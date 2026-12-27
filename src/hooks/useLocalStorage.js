import { useEffect, useRef, useState } from 'react';

function canSave() {
  try {
    localStorage.setItem('spendlite.test', '1');
    localStorage.removeItem('spendlite.test');
    return true;
  } catch {
    return false;
  }
}

// If saved data is damaged, the original text is copied to "<key>.backup"
// before the app carries on with whatever `clean` could recover.
function read(key, clean) {
  let raw = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    // Storage is blocked: start empty.
  }
  if (raw === null) return clean(null);

  let parsed = null;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // Not valid JSON: handled as damaged below.
  }
  const value = clean(parsed);
  if (JSON.stringify(value) !== raw) {
    try {
      localStorage.setItem(`${key}.backup`, raw);
    } catch {
      // No room for a backup. The original stays until the next save.
    }
  }
  return value;
}

// State that is saved in the browser and kept in step across open tabs.
// `clean` turns whatever was saved (or null) into a usable value; define it
// outside the component. The third result is false when saving isn't working.
export function useLocalStorage(key, clean) {
  const [value, setValue] = useState(() => read(key, clean));
  const [saved, setSaved] = useState(canSave);
  const latest = useRef({ value, saved });

  useEffect(() => {
    const onStorage = (event) => {
      // A null key means all storage was cleared.
      if (event.key !== key && event.key !== null) return;
      latest.current.value = read(key, clean);
      setValue(latest.current.value);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key, clean]);

  // `change` receives the current value and returns the new one. It starts
  // from what is in storage, so another tab's changes are never overwritten.
  const update = (change) => {
    const current = latest.current.saved ? read(key, clean) : latest.current.value;
    const next = change(current);
    let ok = true;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      ok = false;
    }
    latest.current = { value: next, saved: ok };
    setValue(next);
    setSaved(ok);
  };

  return [value, update, saved];
}

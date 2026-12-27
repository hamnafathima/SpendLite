import { useEffect, useState } from 'react';

const APP_ROUTES = ['dashboard', 'expenses', 'categories'];

// "#/dashboard", "#/expenses" and "#/categories" open the app. Anything else,
// including in-page anchors such as "#features", is the landing page.
const readRoute = () => {
  const { hash } = window.location;
  const name = hash.slice(2);
  return hash.startsWith('#/') && APP_ROUTES.includes(name) ? name : 'landing';
};

export function useHashRoute() {
  const [route, setRoute] = useState(readRoute);

  useEffect(() => {
    const onChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    // Links such as "#privacy" open at that section; pages open at the top.
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [route]);

  return route;
}

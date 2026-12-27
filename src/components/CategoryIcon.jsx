import { getCategory } from '../data/categories.js';

// Decorative: always shown next to the category or expense name.
export default function CategoryIcon({ id }) {
  const { Icon, color, tint } = getCategory(id);
  return (
    <span className="category-icon" style={{ color, background: tint }} aria-hidden="true">
      <Icon size={20} />
    </span>
  );
}

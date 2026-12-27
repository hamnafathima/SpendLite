import { ArrowRight } from 'lucide-react';
import Brand from './Brand.jsx';

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Brand />
        <nav aria-label="Main">
          <a className="nav-link nav-optional" href="#features">Features</a>
          <a className="nav-link nav-optional" href="#privacy">Privacy</a>
          <a className="button button-small" href="#/dashboard">
            Open app <ArrowRight size={18} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

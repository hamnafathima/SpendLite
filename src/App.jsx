import LandingPage from './pages/LandingPage.jsx';
import AppLayout from './components/AppLayout.jsx';
import { useHashRoute } from './hooks/useHashRoute.js';

export default function App() {
  const route = useHashRoute();
  return route === 'landing' ? <LandingPage /> : <AppLayout route={route} />;
}

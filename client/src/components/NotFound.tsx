import { Link } from 'react-router';
import { Compass } from 'lucide-react';

export function NotFound() {
  return <div className="state-panel"><Compass size={42} /><span className="eyebrow">404 / OFF THE LEARNING PATH</span><h1>This page hasn't been written.</h1><p>There are still plenty of things to discover.</p><Link className="button button-primary" to="/blogs">Explore tutorials</Link></div>;
}

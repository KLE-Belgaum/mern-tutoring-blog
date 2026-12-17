import { Heart, Layers } from 'lucide-react';
import { Link } from 'react-router';

export function Footer() {
  return <footer className="site-footer"><span><Layers size={15} />stacknotes. <span className="footer-tagline">Small notes. Real progress.</span></span><span>Made for learners, with <Heart size={12} /><Link to="/about">About the project</Link></span></footer>;
}

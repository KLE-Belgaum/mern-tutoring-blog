import { useState } from 'react';
import { ArrowUpRight, Layers, Menu, Search, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="Stacknotes home"><span className="brand-icon"><Layers size={23} /></span>stacknotes<span className="brand-period">.</span></Link>
        <span className="brand-divider" /><span className="brand-tagline">A MERN learning journal</span>
        <nav className="desktop-nav" aria-label="Main navigation">
          <NavLink to="/" end>Overview</NavLink><NavLink to="/blogs">All blogs</NavLink><NavLink to="/categories">Categories</NavLink><NavLink to="/about">About</NavLink>
        </nav>
        <div className="nav-actions">
          <button className="nav-search icon-button" aria-label="Search all tutorials" onClick={() => navigate('/blogs?focus=search')}><Search size={19} /></button>
          <Link className="button button-dark contribute-nav" to="/about#contribute">Contribute <ArrowUpRight size={15} /></Link>
          <button className="icon-button mobile-menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X size={23} /> : <Menu size={23} />}</button>
        </div>
      </div>
      {open && <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile navigation">{[['/', 'Overview'], ['/blogs', 'All blogs'], ['/categories', 'Categories'], ['/about', 'About']].map(([to, label]) => <NavLink key={to} to={to ?? '/'} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}</nav>}
    </header>
  );
}

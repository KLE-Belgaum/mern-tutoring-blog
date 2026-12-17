import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Braces, Check, Code2, Database, GitBranch, Layers, Monitor, Server, Sparkles, Terminal, Users } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { BlogCard } from '../components/BlogCard';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { SearchBar } from '../components/SearchBar';
import { useBlogs } from '../hooks/useBlogs';

const tracks = [
  { name: 'JavaScript', icon: Braces, label: 'The language of the web', className: 'yellow', short: 'JS' },
  { name: 'React', icon: Code2, label: 'Build interactive interfaces', className: 'blue', short: 'Re' },
  { name: 'Node.js', icon: Terminal, label: 'JavaScript, server-side', className: 'green', short: 'No' },
  { name: 'MongoDB', icon: Database, label: 'Data that grows with you', className: 'purple', short: 'Mo' },
];

export function HomePage() {
  const { data: blogs, isPending, error, refetch } = useBlogs();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  return (
    <>
      <div className="page-breadcrumb"><span>Workspace</span><span>/</span>Overview<span className="live-indicator"><i />LEARNING IN PUBLIC</span></div>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow"><span />YOUR FULL-STACK JOURNEY STARTS HERE</span>
          <h1>Small concepts.<br />Big <span>possibilities.</span></h1>
          <p>Go from <code>console.log</code> to full-stack confidence.<br className="desktop-break" /> Practical MERN tutorials, written by students who are learning just like you.</p>
          <div className="hero-actions"><Link to="/blogs" className="button button-primary">Find your next concept <ArrowRight size={17} /></Link><Link to="/about" className="text-link">How it works <ArrowUpRight size={15} /></Link></div>
          <div className="hero-proof"><span className="avatar-stack"><i>VK</i><i>AS</i><i>YOU</i></span><span>A little curiosity. A lot of building.<br /><strong>Your next chapter belongs here.</strong></span></div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <span className="visual-orbit orbit-one" /><span className="visual-orbit orbit-two" />
          <div className="floating-label label-browser"><Monitor size={14} />The browser</div>
          <div className="visual-code-window"><div className="window-title"><span><i /><i /><i /></span><small>your-next-idea.ts</small><Code2 size={14} /></div><div className="visual-code"><span className="code-comment">// one concept at a time</span><span><b>const</b> developer = {'{'}</span><span className="indent">curiosity: <em>true</em>,</span><span className="indent">stack: [<i>'M'</i>, <i>'E'</i>, <i>'R'</i>, <i>'N'</i>],</span><span className="indent">learning: <i>'by building'</i></span><span>{'};'}</span><span className="visual-code-last">developer.<strong>start</strong>();<span className="cursor" /></span></div><div className="window-status"><span><i /> All systems ready</span><span>TypeScript</span></div></div>
          <div className="floating-label label-server"><Server size={15} />The server <span><Check size={11} /></span></div>
          <div className="floating-label label-build"><Sparkles size={14} />Learn it. Build it. Own it.</div>
          <span className="visual-plus plus-one">+</span><span className="visual-plus plus-two">+</span>
        </div>
      </section>
      <section className="stats-strip" aria-label="Project at a glance"><div><span className="stat-icon"><BookOpen size={20} /></span><p><strong>{blogs?.length ?? '...'} <small>published tutorial{blogs?.length === 1 ? '' : 's'}</small></strong><span>One concept, clearly explained</span></p></div><div><span className="stat-icon"><Users size={20} /></span><p><strong>57 <small>student contributions planned</small></strong><span>Different perspectives. Shared growth.</span></p></div><div><span className="stat-icon"><GitBranch size={20} /></span><p><strong>100% <small>learning by doing</small></strong><span>Real code. Real understanding.</span></p></div></section>
      <section className="topics-section">
        <div className="section-heading"><div><span className="eyebrow">THE BUILDING BLOCKS</span><h2>One stack. Endless things to build.</h2></div><Link to="/categories" className="text-link">Explore topics <ArrowRight size={15} /></Link></div>
        <div className="track-grid">{tracks.map((track) => {
          const Icon = track.icon;
          const count = blogs?.filter((blog) => blog.category === track.name || blog.tags.some((tag) => tag.toLowerCase() === track.name.toLowerCase())).length ?? 0;
          return <Link key={track.name} to={`/blogs?q=${encodeURIComponent(track.name)}`} className="track-card"><span className={`track-icon tone-${track.className}`}><Icon size={22} /></span><ArrowUpRight className="track-arrow" size={16} /><h3>{track.name}</h3><p>{track.label}</p><small>{count ? `${count} tutorial${count === 1 ? '' : 's'}` : 'Your contribution could be first'} <ArrowRight size={12} /></small></Link>;
        })}</div>
      </section>
      <section id="latest" className="latest-section">
        <div className="section-heading"><div><span className="eyebrow">FRESH FROM THE NOTEBOOK</span><h2>Your next aha! moment.</h2><p>Less jargon. More understanding. Something worth learning today.</p></div><Link to="/blogs" className="text-link">View all blogs <ArrowRight size={15} /></Link></div>
        <form className="home-search-row" onSubmit={(event) => { event.preventDefault(); navigate(`/blogs?q=${encodeURIComponent(search)}`); }}><SearchBar value={search} onChange={setSearch} /><button className="button button-outline" type="submit">Search tutorials <ArrowRight size={15} /></button><span><Layers size={14} />Open source. Always learning.</span></form>
        {isPending ? <LoadingState /> : error ? <ErrorState error={error} onRetry={() => void refetch()} /> : blogs.length ? <div className="home-blog-grid"><BlogCard blog={blogs[0]!} featured /><div className="next-up-card"><span className="next-up-icon"><BookOpen size={23} /></span><span className="eyebrow">THE NOTEBOOK IS JUST OPENING</span><h3>57 concepts.<br />Many voices.<br /><span>One shared journey.</span></h3><p>Our first chapter is live. The rest will be written one student contribution at a time.</p><Link to="/about#contribute" className="text-link">Write the next chapter <ArrowUpRight size={15} /></Link><div className="next-up-foot"><span /><small>Built together, not all at once.</small><ArrowDown size={15} /></div></div></div> : <div className="state-panel"><h3>The first chapter is waiting for you.</h3><Link to="/about#contribute">Contribute a tutorial</Link></div>}
      </section>
      <section className="contribute-banner"><span className="banner-icon"><Code2 size={26} /></span><div><span className="eyebrow">KNOWLEDGE GETS BETTER WHEN IT'S SHARED</span><h2>Learn something. Leave a note.</h2><p>Your explanation might be exactly what makes it click for someone else.</p></div><Link to="/about#contribute" className="button button-dark">Become a contributor <ArrowUpRight size={16} /></Link></section>
    </>
  );
}

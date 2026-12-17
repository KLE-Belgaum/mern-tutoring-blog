import { lazy, Suspense, useMemo, type ComponentType } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { BlogHeader } from '../components/BlogHeader';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { ErrorState } from '../components/ErrorState';
import { LoadingState } from '../components/LoadingState';
import { NotFound } from '../components/NotFound';
import { TableOfContents } from '../components/TableOfContents';
import { useBlogs } from '../hooks/useBlogs';
import { useReadingProgress } from '../hooks/useReadingProgress';
import type { BlogEntry, BlogModule } from '../types/blog';

function TutorialModule({ module }: { module: BlogModule }) {
  const Content = module.default;
  const Demo = module.Demo;
  return <><Content />{Demo && <section id="try-it" className="tutorial-demo"><span className="eyebrow">FROM THEORY TO PRACTICE</span><h2>Try it yourself</h2><Demo /></section>}</>;
}

function Tutorial({ blog, Content }: { blog: BlogEntry; Content: ComponentType }) {
  const progress = useReadingProgress();
  return (
    <>
      <div className="reading-progress" role="progressbar" aria-label="Reading progress" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${progress}%` }} /></div>
      <Link to="/blogs" className="back-link"><ArrowLeft size={15} />Back to all tutorials</Link>
      <div className="article-layout"><article id="tutorial"><BlogHeader blog={blog} /><div className="prose"><Content /></div><div className="article-end"><CheckCircle2 size={24} /><div><h3>One concept down. A whole stack ahead.</h3><p>Understanding comes from building. Try changing the example and see what happens.</p></div></div><Link className="text-link" to="/blogs">Find your next concept <ArrowRight size={16} /></Link></article><aside className="article-sidebar"><TableOfContents items={blog.toc} /><div className="article-tip"><span className="eyebrow">A NOTE TO YOUR FUTURE SELF</span><p>Don't just read the code. Run it, break it, and make it your own.</p></div></aside></div>
    </>
  );
}

export function BlogDetailsPage() {
  const { slug } = useParams();
  const { data: blogs, isPending, error, refetch } = useBlogs();
  const blog = blogs?.find((entry) => entry.slug === slug);
  const Content = useMemo(() => blog ? lazy(async () => {
    const module = await blog.load();
    return { default: () => <TutorialModule module={module} /> };
  }) : null, [blog]);
  if (isPending) return <LoadingState />;
  if (error) return <ErrorState error={error} onRetry={() => void refetch()} />;
  if (!blog || !Content) return <NotFound />;
  return <ErrorBoundary key={slug}><Suspense fallback={<LoadingState label="Opening this chapter..." />}><Tutorial blog={blog} Content={Content} /></Suspense></ErrorBoundary>;
}

import { ArrowRight, BookOpen, GitBranch, GitPullRequest, Users } from 'lucide-react';
import { Link } from 'react-router';
import { CodeBlock } from '../components/CodeBlock';

export function AboutPage() {
  return (
    <>
      <div className="page-breadcrumb"><span>Workspace</span><span>/</span>About</div>
      <header className="page-heading">
        <span className="eyebrow">BUILT BY STUDENTS, FOR STUDENTS</span>
        <h1>Nobody learns a whole stack alone.</h1>
        <p>Stacknotes is our shared MERN learning journal. One assigned concept, one thoughtful tutorial, one contribution at a time.</p>
      </header>
      <div className="about-principles">
        {[
          { icon: BookOpen, title: 'Explain it simply.', text: 'Start with the why. Add working code. Teach the way you wish you had been taught.' },
          { icon: Users, title: 'Make room for 57 voices.', text: 'Every student owns an isolated blog folder. No shared registry, no stepping on each other.' },
          { icon: GitPullRequest, title: 'Learn the open-source way.', text: 'Work in a feature branch, open a pull request, and improve your chapter through code review.' },
        ].map(({ icon: Icon, title, text }) => (
          <section key={title}><Icon size={25} /><h2>{title}</h2><p>{text}</p></section>
        ))}
      </div>
      <section id="contribute" className="contribution-section prose">
        <span className="eyebrow">YOUR FIRST CONTRIBUTION</span>
        <h2>One folder. Your chapter.</h2>
        <h3><GitBranch size={20} /> Start with your feature branch.</h3>
        <p>Before editing, run these steps from the repository root. This is the MCA-01 branch example; use your own tutor-assigned branch name for a different concept.</p>
        <CodeBlock language="bash" filename="Start contributing" code={`# 1. Switch to main
git switch main

# 2. Pull latest changes
git pull origin main

# 3. Create and switch to feature branch
git switch -c feature/mca-01-client-server-architecture-dns-and-http-re

# 4. Verify current branch
git branch --show-current`} />
        <p>Confirm your assigned day and concept with your tutor. Copy the sample folder into your own day/concept path, then replace the tutorial, metadata, examples, and documentation. No shared application files need to change.</p>
        <CodeBlock language="text" filename="Your isolated contribution" code={`client/src/features/blogs/content/
  day-XX/your-concept/
    metadata.json  # title, slug, category, day, author, TOC
    blog.tsx       # your tutorial using shared components
    demo.tsx       # optional interactive example
    examples.ts    # optional code snippets
    README.md      # concept notes and local instructions
    index.ts       # exports your tutorial and optional demo`} />
        <h3><GitBranch size={20} /> Keep your changes in your own lane.</h3>
        <CodeBlock language="bash" filename="Commit and push your contribution" code={`# Create and edit only your assigned blog folder.
git add client/src/features/blogs/content/day-XX/your-concept
git commit -m "feat: add day XX your concept tutorial"
git push -u origin HEAD`} />
        <p>Open a pull request against <code>main</code>. Include what you teach, how to test the demo, and screenshots if relevant. Follow the repository's contribution guide and PR checklist before requesting review.</p>
        <div className="info-note">
          <strong>Local-first, intentionally.</strong>
          <p>Vite discovers tutorial metadata and lazy-loads each chapter. Express independently reads that same metadata. MongoDB is optional and reserved for future dynamic features, not static lessons.</p>
        </div>
        <Link className="button button-primary" to="/blogs">Read the sample tutorial <ArrowRight size={16} /></Link>
      </section>
    </>
  );
}

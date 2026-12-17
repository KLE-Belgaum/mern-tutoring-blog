# Student contribution guide

## Start here: create your feature branch

Before editing, run these commands from the root of your cloned repository. This is the MCA-01 example; students assigned a different concept should use their own tutor-assigned branch name.

```powershell
# 1. Switch to main
git switch main

# 2. Pull latest changes
git pull origin main

# 3. Create and switch to feature branch
git switch -c feature/mca-01-client-server-architecture-dns-and-http-re

# 4. Verify current branch
git branch --show-current
```

## The isolation rule

**One student. One assigned concept. One dedicated blog folder. One feature branch. One pull request to `main`.**

Your PR should change only:

```text
client/src/features/blogs/content/day-XX/your-concept/
```

Do not change another chapter, shared components, routes, discovery code, package manifests, lockfiles, global CSS, or the backend for a normal tutorial contribution. If shared infrastructure is missing, open an issue for the tutor rather than mixing it into your chapter.

There are 57 syllabus days. Confirm your assigned day and concept with your tutor. Do not invent or claim another student's assignment. Multiple concepts can share a day when explicitly assigned; slugs must be globally unique.

## 1. Clone the repository if needed

```powershell
git clone YOUR-REPOSITORY-URL
Set-Location YOUR-REPOSITORY
```

After cloning, follow the four steps at the top before making changes. If you already cloned the repository, start with those steps directly.

Use your tutor-assigned branch name when provided. Otherwise, use the default branch pattern: `feat/day-XX-short-kebab-case-concept`.

- `feat/day-02-http-methods`
- `feat/day-14-react-state`
- For a correction to your own chapter: `fix/day-14-react-state-demo`
- Avoid `main`, your name alone, spaces, and generic branches such as `updates`.

## 2. Copy the complete sample into your own folder

Run from the repository root, replacing the example destination with your assignment:

```powershell
New-Item -ItemType Directory -Force client\src\features\blogs\content\day-02
Copy-Item -Recurse client\src\features\blogs\content\day-01\client-server-architecture client\src\features\blogs\content\day-02\your-concept
```

The destination must be new. Do not overwrite or rename the original sample.

| File in your folder | Responsibility |
| --- | --- |
| `metadata.json` | Required discovery data; plain JSON, no imports |
| `blog.tsx` | Required tutorial component, default export |
| `index.ts` | Required module entry, exports the default tutorial and optional named `Demo` |
| `demo.tsx` | Optional interactive exercise |
| `examples.ts` | Optional source-code strings or small example helpers |
| `README.md` | Required concept explanation, prerequisites, setup, expected results, and references |

Keep related assets and optional focused tests inside your folder. Use original or appropriately licensed content, cite references, and do not add dependencies without a separate maintainer discussion.

## 3. Replace every part of the sample

Example metadata contract:

```json
{
  "slug": "your-concept",
  "title": "A clear title for your assigned concept",
  "description": "What the reader will understand and build.",
  "category": "JavaScript",
  "day": 2,
  "tags": ["javascript", "functions"],
  "author": { "name": "Your Name", "role": "Student contributor" },
  "publishedAt": "2026-12-17",
  "readingMinutes": 7,
  "level": "Beginner",
  "toc": [
    { "id": "the-concept", "label": "The concept" },
    { "id": "worked-example", "label": "A worked example" },
    { "id": "try-it", "label": "Try it yourself" }
  ]
}
```

Rules:

- `slug`: unique lowercase letters/numbers separated by hyphens. It becomes `/blogs/your-concept`. Keep it stable after publication.
- `day`: a JSON integer from 1 to 57, not a quoted string.
- `category`: a nonempty topic name. Reuse an existing spelling when appropriate; new categories appear automatically.
- `publishedAt`: a valid `YYYY-MM-DD` date.
- `readingMinutes`: a positive integer; estimate honestly.
- `level`: exactly `Beginner`, `Intermediate`, or `Advanced`.
- `tags`: at least one nonempty string, searchable across the catalog.
- `toc`: nonempty list of unique kebab-case IDs and reader-friendly labels.
- Every TOC ID must match a section ID in your tutorial.
- With a `Demo` export, the detail layout adds `<section id="try-it">` and its heading. Include that TOC entry but do **not** duplicate the ID or heading inside the demo.
- Without a demo, remove its import/export and the `try-it` TOC entry (unless your written content owns that section).

Do not add your title to a shared array. Do not create another route. The folder is the registration.

## 4. Reuse the shared UI

For the standard day/concept folder depth:

```tsx
// blog.tsx
import { CodeBlock } from '../../../../../components/CodeBlock';

export default function MyTutorial() {
  return (
    <>
      <section id="the-concept">
        <h2>Explain the concept first</h2>
        <p>Start with the problem this concept solves.</p>
      </section>
      <section id="worked-example">
        <h2>Show a working example</h2>
        <CodeBlock
          language="typescript"
          filename="example.ts"
          code={'const greet = (name: string) => `Hello, ${name}!`;'}
        />
      </section>
    </>
  );
}
```

```ts
// index.ts
export { default } from './blog';
export { default as Demo } from './demo'; // Remove if there is no demo.
```

The application supplies the navbar, sidebar, footer, blog header, reading progress, bookmarks, error boundary, and table of contents. Your component supplies only the tutorial body. Use the existing prose styles and Tailwind utility classes inside your own module; do not duplicate the application shell.

Use `CodeBlock` for highlighted code and copy functionality. Use `apiGet` from the shared API service when making requests; handle loading and errors visibly. Never put credentials in the client or expose MongoDB directly to the browser. TypeScript types alone are not runtime validation.

An interactive demo should:

- Explain what to do and what result to expect.
- Use component-local state for its own interaction.
- Be keyboard accessible and work at narrow screen widths.
- Label inputs and report loading, success, and errors.
- Clean up event listeners, timers, subscriptions, and abandoned requests.
- Never mutate another tutorial's state or register global routes/styles.

## 5. Verify locally

From the repository root:

```powershell
Set-Location client
npm ci
npm test
npm run build
npm run dev
```

Use a second terminal for the backend if your demo needs it:

```powershell
Set-Location server
npm ci
npm test
npm run build
npm run dev
```

Visit the listing, search for your title and tag, choose your category and day, open your detail route directly, click every TOC link, copy each snippet, and exercise the demo on desktop and mobile. Test failure states, not just the happy path. Verify that the existing sample still works.

Your backend contribution should not be needed. Its catalog reads your metadata automatically. A frontend reload may be needed after creating new files; production deployments require rebuilding both applications.

## 6. Review, commit, and open a PR

```powershell
# Back at repository root; substitute your actual branch and folder.
git status --short
git diff --check
git add client\src\features\blogs\content\day-02\your-concept
git diff --cached --stat
git commit -m "feat: add day 02 your concept tutorial"
git push -u origin HEAD
gh pr create --base main --title "Day 02: Your concept" --body-file .github\pull_request_template.md
```

Fill in the PR template before requesting review. If you do not use GitHub CLI, open the repository's **Compare & pull request** link and target `main`.

To incorporate later upstream work without rewriting published history:

```powershell
git fetch origin
git merge origin/main
# Resolve only understood conflicts. Ask the tutor about shared-file conflicts.
git push
```

Do not use force-push, edit others' chapters to resolve unrelated problems, or commit `node_modules`, output directories, environment files, API keys, passwords, or connection strings.

## Code review checklist

- [ ] Assigned day/concept confirmed; branch and PR target follow the convention.
- [ ] Only the student's isolated contribution folder changed.
- [ ] Metadata is valid; slug is unique and stable.
- [ ] Content is accurate, beginner-friendly, original, and references are credited.
- [ ] Chapter explains motivation, concept, worked example, pitfalls, and a practical challenge.
- [ ] Shared UI is reused; no duplicated shell, central registry edits, or new global CSS.
- [ ] Code compiles, snippets run, and the demo visibly handles failures.
- [ ] All TOC targets exist; demo section IDs are not duplicated.
- [ ] Navigation, copy buttons, and input controls work with keyboard and mobile.
- [ ] No secrets, generated files, or unrelated dependency changes.
- [ ] Client and server tests/builds pass; screenshots and test notes are attached.

Maintainers own shared contracts. Client and server deliberately have independent Zod schemas, with no cross-application TypeScript imports. If the metadata contract changes, maintainers must update both schemas and their tests in a dedicated infrastructure PR.

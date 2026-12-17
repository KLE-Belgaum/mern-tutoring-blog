# Stacknotes - MERN Tutoring Blog

A working, local-first learning platform for **57 independent student contributions**. Built with React 19, Vite, TypeScript, Tailwind CSS 4, React Router 7, TanStack Query 5, Express 5, Mongoose, and Zod.

One complete sample is published: **Day 01 - Client-server architecture**. The other 56 tutorials are deliberately not fabricated. Students add their own chapters without editing a shared registry, route, or other student's folder.

## Run locally

Use **Node.js 22.18+** (Node 24 LTS recommended) and npm. No MongoDB account, API key, or environment file is required.

Open two terminals from the repository root.

```powershell
# Terminal 1 - backend
Set-Location server
npm ci
npm run dev
```

```powershell
# Terminal 2 - frontend
Set-Location client
npm ci
npm run dev
```

- Website: <http://127.0.0.1:5173>
- API health: <http://127.0.0.1:4000/api/health>
- Sample chapter: <http://127.0.0.1:5173/blogs/client-server-architecture>
- Vite proxies `/api` requests to port 4000.
- The frontend works without the backend. The sample's **Send request** demo needs the backend.
- Dependencies and lockfiles are separate. There is intentionally no root application or workspace package.

## What's included

- Home, All Blogs, Blog Details, Categories, About, and not-found pages.
- Responsive navigation, topic navigation, category badges, blog cards, and search.
- Combined category/day/search filters with shareable query-string URLs.
- Saved tutorials in local browser storage, with explicit storage error messages.
- Lazy-loaded individual tutorials, code highlighting, copy buttons, reading progress, and table of contents.
- A real API playground in the sample chapter, including request/loading/error states.
- A modular, validated Express API with pagination and optional MongoDB.
- Vitest, React Testing Library, and Supertest for manual validation. Automatic GitHub Actions validation is disabled.

## How isolated contributions work

Every chapter owns a folder under `client/src/features/blogs/content/day-XX/concept-slug/`.

1. `metadata.json` describes the chapter without importing React code.
2. Vite's `import.meta.glob` eagerly discovers only that metadata.
3. A second glob finds each `index.ts` and lazy-loads its component when the detail route is opened.
4. The catalog validates metadata, missing exports/files, and duplicate slugs. Invalid contributions produce an explicit error, never a silently missing card.
5. Categories, available syllabus days, topic links, and cards derive from the discovered metadata.
6. Express independently walks the metadata directory. It does **not** import frontend code.
7. The server build packages metadata into `server/dist/content`. Its built application does not need the frontend source tree at runtime.

Add a folder and reload the development page (Vite also watches glob additions). Rebuild both applications for production. No shared registration step exists.

The client uses local metadata through TanStack Query for its catalog, not an API-to-local fallback. API requests are a separate service used by live demos. This keeps static lessons readable offline after assets are loaded and makes failures unambiguous. There is no service worker/offline-install support.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the student workflow and metadata contract.

## API

All responses are JSON. Tutorial endpoints expose **metadata**, not executable TSX or rendered HTML; the frontend owns tutorial presentation.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Service and optional database readiness |
| GET | `/api/blogs` | Filtered, paginated catalog |
| GET | `/api/blogs/search?q=HTTP` | Search (nonempty `q` required) |
| GET | `/api/blogs/:slug` | One tutorial's metadata |
| GET | `/api/categories` | Category names and published counts |

Catalog/search parameters can be combined:

| Parameter | Rules |
| --- | --- |
| `q` | Case-insensitive substring in title, description, category, tags, or author name; max 200 characters |
| `category` | Exact category name; max 100 characters |
| `day` | Integer 1-57 |
| `page` | Integer 1-100000; defaults to 1 |
| `limit` | Integer 1-100; defaults to 12 |

Unknown parameters and invalid shapes return `400`; missing tutorials/routes return `404`. Unexpected failures are logged on the server and return `500` without exposing filesystem paths.

```powershell
Invoke-RestMethod 'http://127.0.0.1:4000/api/blogs/search?q=HTTP&category=Fundamentals&day=1&limit=5'
```

```json
{
  "data": ["tutorial metadata objects"],
  "pagination": { "page": 1, "limit": 5, "total": 1, "totalPages": 1 }
}
```

The array above illustrates the envelope; actual entries are metadata objects matching the sample, not strings. Detail responses use `{ "data": { ... } }`; categories use `{ "data": [{ "name": "Fundamentals", "count": 1 }] }`. An empty result has `data: []`, `total: 0`, and `totalPages: 0`. Health returns `503` if an explicitly enabled database becomes disconnected.

## Configuration

Set process environment variables in the terminal or hosting platform. Environment-example files are not included because this workspace's organization policy blocks them. No credentials have been created or stored.

| Application | Variable | Default / purpose |
| --- | --- | --- |
| Server | `PORT` | `4000` |
| Server | `CLIENT_ORIGIN` | `http://localhost:5173,http://127.0.0.1:5173`; comma-separated allowed browser origins |
| Server | `BLOG_CONTENT_DIR` | Optional catalog directory. Relative paths resolve from the server working directory |
| Server | `MONGODB_URI` | Unset: database disabled. Set only for an intentional persistence feature |
| Client | `VITE_API_URL` | Empty: relative `/api`. Otherwise an API origin, e.g. `https://api.example.com` (without `/api`) |

Run npm commands from their application directory. In development the catalog defaults to the sibling frontend content directory. Compiled production code prefers its packaged `dist/content`. An explicit `BLOG_CONTENT_DIR` overrides either default and must also be supplied at server build time when packaging an external content source.

Vite variables are public and substituted **at build time**. Never put secrets in `VITE_*`. Changing the backend port also requires updating the Vite proxy (a maintainer task). Optional local environment files are ignored by Git; the Node scripts can load them when present, but none are required.

### MongoDB, only when needed

With `MONGODB_URI` unset, no database connection is attempted. With it set, startup waits for a successful connection and fails explicitly if unavailable. `blog.model.ts` reserves a small editorial model for a future persistence feature; it is not queried by the static catalog. Comments, authentication, and user accounts are intentionally out of scope.

Do not duplicate tutorial content into MongoDB. User-owned progress, bookmarks shared across devices, or moderated comments are sensible future database use cases. Add authentication, authorization, validation, and feature-specific routes before exposing database writes.

## Tests and production builds

```powershell
Set-Location client
npm test
npm run typecheck
npm run build
Set-Location ..\server
npm test
npm run typecheck
npm run build
```

The backend tests use temporary metadata folders and do not require MongoDB. Client tests verify folder discovery (including 57 contributions), lazy detail rendering, TOC targets, filtering, and clipboard success/failure.

Frontend output is `client/dist`. Backend output is `server/dist`, including a clean metadata snapshot in `dist/content`. Build both from the same commit to keep them in sync.

```powershell
# From server/, after building
npm start

# From client/, in another terminal, to inspect the production frontend
npm run preview
```

Vite preview is not a production hosting server. Host the frontend as static assets with SPA fallback to `index.html`; exclude `/api` from that fallback. Proxy `/api` to the backend or build with `VITE_API_URL` and configure `CLIENT_ORIGIN`. The API listens on loopback intentionally: deploy it behind a reverse proxy on the same host, or have a maintainer configure the listener for the target container/platform. Install production backend dependencies with `npm ci --omit=dev` and retain `dist/content`.

See [docs/VERIFICATION.md](docs/VERIFICATION.md) for executed checks, browser evidence, and limitations.

## Repository file inventory

Generated dependency/build directories are intentionally omitted and ignored.

```text
.
|-- .editorconfig
|-- .gitignore
|-- README.md
|-- CONTRIBUTING.md
|-- .github/
|   `-- pull_request_template.md
|-- docs/
|   `-- VERIFICATION.md
|-- client/
|   |-- index.html
|   |-- package.json
|   |-- package-lock.json
|   |-- tsconfig.json
|   |-- vite.config.ts
|   |-- public/favicon.svg
|   `-- src/
|       |-- main.tsx
|       |-- styles.css
|       |-- vite-env.d.ts
|       |-- components/
|       |   |-- BlogCard.tsx
|       |   |-- BlogHeader.tsx
|       |   |-- BookmarkButton.tsx
|       |   |-- CategoryBadge.tsx
|       |   |-- CodeBlock.tsx
|       |   |-- CopyCodeButton.tsx
|       |   |-- CopyCodeButton.test.tsx
|       |   |-- ErrorBoundary.tsx
|       |   |-- ErrorState.tsx
|       |   |-- Footer.tsx
|       |   |-- LoadingState.tsx
|       |   |-- Navbar.tsx
|       |   |-- NotFound.tsx
|       |   |-- SearchBar.tsx
|       |   |-- Sidebar.tsx
|       |   `-- TableOfContents.tsx
|       |-- layouts/AppLayout.tsx
|       |-- pages/
|       |   |-- AboutPage.tsx
|       |   |-- BlogDetailsPage.tsx
|       |   |-- BlogDetailsPage.test.tsx
|       |   |-- BlogsPage.tsx
|       |   |-- CategoriesPage.tsx
|       |   `-- HomePage.tsx
|       |-- routes/index.tsx
|       |-- features/blogs/
|       |   |-- catalog.ts
|       |   |-- catalog.test.ts
|       |   |-- discovery.ts
|       |   `-- content/day-01/client-server-architecture/
|       |       |-- metadata.json
|       |       |-- blog.tsx
|       |       |-- demo.tsx
|       |       |-- examples.ts
|       |       |-- README.md
|       |       `-- index.ts
|       |-- services/api.ts
|       |-- hooks/
|       |   |-- useBlogs.ts
|       |   `-- useReadingProgress.ts
|       |-- store/SavedBlogsProvider.tsx
|       |-- types/blog.ts
|       `-- utils/format.ts
`-- server/
    |-- package.json
    |-- package-lock.json
    |-- tsconfig.json
    |-- vitest.config.ts
    `-- src/
        |-- index.ts
        |-- app.ts
        |-- app.test.ts
        |-- config/
        |   |-- env.ts
        |   `-- database.ts
        |-- middleware/errorHandler.ts
        |-- utils/HttpError.ts
        |-- scripts/copy-content.ts
        `-- modules/blogs/
            |-- blog.controller.ts
            |-- blog.service.ts
            |-- blog.routes.ts
            |-- blog.model.ts
            `-- blog.validation.ts
```

## Maintainer: publish to GitHub

The starter can be initialized locally on `main`; no remote, commit, or PR is created automatically. Review the files first.

```powershell
# Only if the downloaded copy does not already have Git initialized:
git init -b main
git status --short
git add .
git diff --cached --stat
git commit -m "chore: initialize MERN tutoring blog"
gh repo create YOUR-REPOSITORY --private --source=. --remote=origin --push
```

Choose the intended repository visibility before publishing. In GitHub settings, protect `main`, require pull requests, and require at least one reviewer. Automatic client/server validation checks have been removed; run the tests, type-checks, and builds manually before merging. Students should not push directly to `main`. Assignment tracking belongs in tutor-managed GitHub issues, not a student-edited shared registry.

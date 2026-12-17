# Day 01 - Client-server architecture

## Learning goals

- Distinguish the browser client, Express server, and database.
- Trace an HTTP request, route handler, status code, and JSON response.
- Explain the roles of MongoDB, Express, React, and Node.js.
- Make a real frontend-to-backend request and handle its error state.
- Understand why static tutorials do not require database persistence.

## Prerequisites

Basic JavaScript functions, objects, and promises; Node.js 22.18+; dependencies installed in both applications.

## Files

- `metadata.json`: catalog entry, author, day, category, tags, and section anchors.
- `blog.tsx`: written explanation using the shared `CodeBlock`.
- `examples.ts`: standalone server/client snippets and HTTP/folder examples.
- `demo.tsx`: real API requests managed by TanStack Query.
- `index.ts`: default tutorial export and optional named `Demo`.

The layout supplies the header, TOC, progress indicator, and the demo's `try-it` section wrapper.

## Run

From the repository root, start `npm run dev` in `server` and `client` in separate terminals. Open `/blogs/client-server-architecture` on the frontend at port 5173.

In the practical exercise:

1. Choose `/api/health`, then **Send request**.
2. Expect `200 OK`, measured elapsed time, and JSON with `status: "ok"`.
3. With MongoDB unset, the health body reports `database: "disabled"`. That is intentional.
4. Choose `/api/blogs`, `/api/categories`, and the HTTP search endpoint. Compare their response envelopes.
5. Stop the backend and retry. Expect an explicit request error, not fake successful data.
6. Restart the backend and retry to recover.

The examples are illustrative standalone snippets; do not paste a second listener into the running application.

## Challenge

Explain where a future "save my reading history" feature should store its data and why a static tutorial catalog does not need the same storage. Then describe the method, path, status, and response body of a successful health request.

## References

- [MDN: Overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview)
- [MDN: Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [Express: Routing](https://expressjs.com/en/guide/routing.html)
- [Vite: Development server proxy](https://vite.dev/config/server-options.html#server-proxy)

To contribute a different concept, follow the root [student contribution guide](../../../../../../../CONTRIBUTING.md). Copy this folder; do not modify it as part of your assigned chapter.

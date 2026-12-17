export const serverExample = `import express from 'express';

const app = express();

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', message: 'Hello from the server!' });
});

app.listen(4000, '127.0.0.1', () => {
  console.log('Server ready at http://127.0.0.1:4000');
});`;

export const clientExample = `interface HealthResponse {
  status: string;
}

async function checkServer(signal?: AbortSignal): Promise<HealthResponse> {
  // Vite forwards /api to http://127.0.0.1:4000 in development.
  const response = await fetch('/api/health', { signal });

  // fetch does not reject automatically for HTTP errors.
  if (!response.ok) {
    throw new Error(\`Request failed: \${response.status}\`);
  }

  const body: unknown = await response.json();
  if (
    typeof body !== 'object' || body === null ||
    !('status' in body) || typeof body.status !== 'string'
  ) {
    throw new Error('The server returned an invalid health response');
  }
  return { status: body.status };
}`;

export const httpExample = `GET /api/health HTTP/1.1
Host: 127.0.0.1:4000
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{ "status": "ok", "service": "stacknotes-api", "database": "disabled" }`;

export const layoutExample = `mern-tutoring-blog/
  client/                  # React + Vite; port 5173
    src/
      components/          # reusable UI
      features/blogs/      # discovery and isolated tutorials
      services/            # HTTP requests
  server/                  # Express; port 4000
    src/
      modules/blogs/       # routes -> controller -> service
      config/              # environment and optional database
    dist/content/          # metadata packaged during server build`;

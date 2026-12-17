const apiBase = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');

export async function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${apiBase}/api${path}`, {
    signal,
    headers: { Accept: 'application/json' },
  });
  if (!response.ok) {
    throw new Error(`API request failed (${response.status} ${response.statusText}). Check that the server is running.`);
  }
  return response.json() as Promise<T>;
}

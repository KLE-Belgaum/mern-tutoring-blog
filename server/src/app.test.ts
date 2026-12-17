import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { createApp } from './app.ts';
import { readCatalog } from './modules/blogs/blog.service.ts';
import { blogMetadataSchema } from './modules/blogs/blog.validation.ts';

const sample = blogMetadataSchema.parse({
  slug: 'client-server-architecture',
  title: 'Client-server architecture',
  description: 'Understanding HTTP requests and responses.',
  category: 'Fundamentals',
  day: 1,
  tags: ['HTTP'],
  author: { name: 'Test Author', role: 'Test fixture' },
  publishedAt: '2026-12-17',
  readingMinutes: 5,
  level: 'Beginner',
  toc: [{ id: 'overview', label: 'Overview' }],
});
let contentDir: string;
let app: ReturnType<typeof createApp>;

beforeAll(async () => {
  contentDir = await mkdtemp(join(tmpdir(), 'stacknotes-test-'));
  const first = join(contentDir, 'day-01', 'architecture');
  const second = join(contentDir, 'day-02', 'state');
  await mkdir(first, { recursive: true });
  await mkdir(second, { recursive: true });
  await writeFile(join(first, 'metadata.json'), JSON.stringify(sample));
  await writeFile(join(second, 'metadata.json'), JSON.stringify({
    ...sample, slug: 'react-state', title: 'Understanding state', day: 2, category: 'React',
  }));
  app = createApp({ contentDir, clientOrigins: ['http://localhost:5173'] });
});

afterAll(async () => { if (contentDir) await rm(contentDir, { recursive: true, force: true }); });

describe('local tutorial API (no database required)', () => {
  it('reports healthy with optional MongoDB disabled', async () => {
    const response = await request(app).get('/api/health').expect(200);
    expect(response.body).toEqual({ status: 'ok', service: 'stacknotes-api', database: 'disabled' });
  });

  it('returns a degraded status when an enabled database is disconnected', async () => {
    const response = await request(createApp({ contentDir, databaseEnabled: true })).get('/api/health').expect(503);
    expect(response.body.database).toBe('disconnected');
  });

  it('lists in day order with explicit pagination', async () => {
    const response = await request(app).get('/api/blogs?page=2&limit=1').expect(200);
    expect(response.body.data.map((blog: { slug: string }) => blog.slug)).toEqual(['react-state']);
    expect(response.body.pagination).toEqual({ page: 2, limit: 1, total: 2, totalPages: 2 });
  });

  it('combines search, category, and syllabus day filters', async () => {
    const response = await request(app).get('/api/blogs/search').query({ q: 'hTtP', category: 'React', day: 2 }).expect(200);
    expect(response.body.data.map((blog: { slug: string }) => blog.slug)).toEqual(['react-state']);
    const empty = await request(app).get('/api/blogs?category=Missing').expect(200);
    expect(empty.body).toMatchObject({ data: [], pagination: { total: 0, totalPages: 0 } });
  });

  it('matches the search route before the slug route and validates query input', async () => {
    await request(app).get('/api/blogs/search').expect(400);
    for (const query of ['day=58', 'page=0', 'limit=101', 'q[a]=bad', 'day=1&day=2']) {
      const response = await request(app).get(`/api/blogs?${query}`).expect(400);
      expect(response.body.error.message).toBe('Invalid request');
    }
  });

  it('returns metadata for a known slug and 404 for missing routes or tutorials', async () => {
    const response = await request(app).get(`/api/blogs/${sample.slug}`).expect(200);
    expect(response.body).toEqual({ data: sample });
    await request(app).get('/api/blogs/not-here').expect(404);
    const missing = await request(app).get('/api/not-here').expect(404);
    expect(missing.body.error.message).toBe('API route not found');
  });

  it('discovers categories and returns counts', async () => {
    const response = await request(app).get('/api/categories').expect(200);
    expect(response.body.data).toEqual([{ name: 'Fundamentals', count: 1 }, { name: 'React', count: 1 }]);
  });

  it('applies CORS only to configured frontend origins', async () => {
    const allowed = await request(app).get('/api/health').set('Origin', 'http://localhost:5173').expect(200);
    expect(allowed.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    const denied = await request(app).get('/api/health').set('Origin', 'http://untrusted.invalid').expect(200);
    expect(denied.headers['access-control-allow-origin']).toBeUndefined();
  });

  it('discovers a newly added folder on the next request, without a shared registry', async () => {
    const directory = join(contentDir, 'day-03', 'new-concept');
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'metadata.json'), JSON.stringify({
      ...sample, slug: 'new-concept', day: 3, category: 'New category',
    }));
    try {
      const response = await request(app).get('/api/blogs/new-concept').expect(200);
      expect(response.body.data.day).toBe(3);
      const categories = await request(app).get('/api/categories').expect(200);
      expect(categories.body.data).toContainEqual({ name: 'New category', count: 1 });
    } finally {
      await rm(directory, { recursive: true, force: true });
    }
  });

  it('rejects duplicates and surfaces malformed metadata without leaking file paths', async () => {
    const directory = join(contentDir, 'invalid-contribution');
    await mkdir(directory);
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    try {
      await writeFile(join(directory, 'metadata.json'), JSON.stringify(sample));
      await expect(readCatalog(contentDir)).rejects.toThrow('Duplicate tutorial slug');
      await writeFile(join(directory, 'metadata.json'), '{"day":58}');
      const response = await request(app).get('/api/blogs').expect(500);
      expect(response.body.error.message).toBe('Unable to process this request. Check the server logs.');
      expect(JSON.stringify(response.body)).not.toContain(contentDir);
      expect(log).toHaveBeenCalled();
    } finally {
      log.mockRestore();
      await rm(directory, { recursive: true, force: true });
    }
  });
});

import type { ComponentType } from 'react';
import { z } from 'zod';

export const blogMetadataSchema = z.object({
  slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  day: z.number().int().min(1).max(57),
  tags: z.array(z.string().min(1)).min(1),
  author: z.object({ name: z.string().min(1), role: z.string().min(1) }),
  publishedAt: z.iso.date(),
  readingMinutes: z.number().int().positive(),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  toc: z.array(z.object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    label: z.string().min(1),
  })).min(1),
}).superRefine((blog, ctx) => {
  if (new Set(blog.toc.map((item) => item.id)).size !== blog.toc.length) {
    ctx.addIssue({ code: 'custom', message: 'Table of contents IDs must be unique', path: ['toc'] });
  }
});

export type BlogMetadata = z.infer<typeof blogMetadataSchema>;
export interface BlogModule {
  default: ComponentType;
  Demo?: ComponentType;
}
export interface BlogEntry extends BlogMetadata {
  load: () => Promise<BlogModule>;
}
export interface BlogFilters {
  q?: string;
  category?: string;
  day?: number;
}

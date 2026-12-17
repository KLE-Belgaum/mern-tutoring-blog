import type { Request, Response } from 'express';
import type { BlogService } from './blog.service.ts';
import { blogQuerySchema, blogSearchSchema, slugSchema } from './blog.validation.ts';

export function createBlogController(service: BlogService) {
  return {
    async list(request: Request, response: Response) {
      response.json(await service.list(blogQuerySchema.parse(request.query)));
    },
    async search(request: Request, response: Response) {
      response.json(await service.list(blogSearchSchema.parse(request.query)));
    },
    async detail(request: Request, response: Response) {
      response.json({ data: await service.getBySlug(slugSchema.parse(request.params.slug)) });
    },
    async categories(_request: Request, response: Response) {
      response.json({ data: await service.categories() });
    },
  };
}

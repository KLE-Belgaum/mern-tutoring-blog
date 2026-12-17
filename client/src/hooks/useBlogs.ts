import { useQuery } from '@tanstack/react-query';
import { discoverBlogs } from '../features/blogs/discovery';

export function useBlogs() {
  return useQuery({
    queryKey: ['local-blogs'],
    queryFn: discoverBlogs,
    staleTime: Infinity,
    retry: false,
  });
}

import { axiosClient } from './axiosClient';
import type { NewsCardProps } from '../ui/Card/type';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export interface NewsResponse {
  data: NewsCardProps[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface SingleNewsResponse {
  data: NewsCardProps;
}

export const newsApi = {
  getNews: async (page: number = 1, limit: number = 10, category?: string): Promise<NewsResponse> => {
    const params = new URLSearchParams({
      page: page.toString(),
      limit: limit.toString(),
      ...(category && { category })
    });
    
    const response = await axiosClient.get(`/news?${params}`);
    return response.data;
  },

  getNewsBySlug: async (slug: string): Promise<SingleNewsResponse> => {
    const response = await axiosClient.get(`/news/${slug}`);
    return response.data;
  },

  getFeaturedNews: async (): Promise<NewsResponse> => {
    return await newsApi.getNews(1, 1);
  },

  getRelatedNews: async (newsId: string, limit: number = 6): Promise<NewsResponse> => {
    const response = await axiosClient.get(`/news/${newsId}/related?limit=${limit}`);
    return response.data;
  },

  getCategories: async (): Promise<{ data: string[] }> => {
    const response = await axiosClient.get('/news/categories');
    return response.data;
  },

  searchNews: async (query: string, page: number = 1, limit: number = 10): Promise<NewsResponse> => {
    const params = new URLSearchParams({
      q: query,
      page: page.toString(),
      limit: limit.toString()
    });
    
    const response = await axiosClient.get(`/news/search?${params}`);
    return response.data;
  },

  createNews: async (newsData: {
    title: string;
    content: string;
    category: string;
    imageUrl?: string;
    image?: string;
    author_id?: number;
  }): Promise<SingleNewsResponse> => {
    const response = await axiosClient.post('/news', newsData);
    return response.data;
  },

  updateNews: async (id: string, newsData: {
    title?: string;
    content?: string;
    category?: string;
    imageUrl?: string;
    image?: string;
    author_id?: number;
  }): Promise<SingleNewsResponse> => {
    const response = await axiosClient.put(`/news/${id}`, newsData);
    return response.data;
  },

  deleteNews: async (id: string): Promise<{ message: string }> => {
    const response = await axiosClient.delete(`/news/${id}`);
    return response.data;
  }
};

export const newsQueryKeys = {
  list: (page = 1, limit = 10, category?: string) => ['news', 'list', { page, limit, category }] as const,
  item: (slug: string) => ['news', 'item', slug] as const,
  categories: ['news', 'categories'] as const,
  featured: ['news', 'featured'] as const,
  related: (id: string) => ['news', 'related', id] as const,
  search: (q: string, page = 1, limit = 10) => ['news', 'search', { q, page, limit }] as const
};

export const useNewsList = (
  page = 1,
  limit = 10,
  category?: string,
  options?: any
) => {
  return useQuery<NewsResponse, unknown>({
    queryKey: newsQueryKeys.list(page, limit, category),
    queryFn: () => newsApi.getNews(page, limit, category),
    staleTime: 1000 * 60 * 2, // 2 minutes
    cacheTime: 1000 * 60 * 10, // 10 minutes
    keepPreviousData: true,
    ...options
  });
};

export const useNews = (slug: string | null, options?: any) => {
  return useQuery<SingleNewsResponse, unknown>({
    queryKey: slug ? newsQueryKeys.item(slug) : ['news', 'item', 'empty'],
    queryFn: () => (slug ? newsApi.getNewsBySlug(slug) : Promise.reject('No slug')),
    enabled: !!slug,
    staleTime: 1000 * 60 * 5,
    ...options
  });
};

export const useCategories = (options?: any) => {
  return useQuery<{ data: string[] }, unknown>({
    queryKey: newsQueryKeys.categories,
    queryFn: () => newsApi.getCategories(),
    staleTime: 1000 * 60 * 60, // 1 hour
    cacheTime: 1000 * 60 * 60 * 6, // 6 hours
    ...options
  });
};

export const useCreateNews = (options?: any) => {
  const qc = useQueryClient();
  return useMutation<SingleNewsResponse, unknown, Parameters<typeof newsApi.createNews>[0]>({
    mutationFn: (vars) => newsApi.createNews(vars),
    onSuccess: (data: SingleNewsResponse, variables: any, context: any) => {
      // Invalidate lists so new item appears
      qc.invalidateQueries({ queryKey: ['news'] });
      qc.invalidateQueries({ queryKey: newsQueryKeys.list() });
      if (options?.onSuccess) options.onSuccess(data, variables, context);
    },
    ...options
  });
};

export const useUpdateNews = (options?: any) => {
  const qc = useQueryClient();
  return useMutation<SingleNewsResponse, unknown, { id: string; payload: any }>({
    mutationFn: ({ id, payload }) => newsApi.updateNews(id, payload),
    onSuccess: (data: SingleNewsResponse) => {
      qc.invalidateQueries({ queryKey: ['news'] });
      if ((data as any)?.data?.slug) qc.invalidateQueries({ queryKey: newsQueryKeys.item((data as any).data.slug) });
      if (options?.onSuccess) options.onSuccess(data);
    },
    ...options
  });
};

export const useDeleteNews = (options?: any) => {
  const qc = useQueryClient();
  return useMutation<{ message: string }, unknown, string>({
    mutationFn: (id: string) => newsApi.deleteNews(id),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ['news'] });
      if (options?.onSuccess) options.onSuccess(data);
    },
    ...options
  });
};

export const useSearchNews = (query: string, page = 1, limit = 10, options?: any) => {
  return useQuery<NewsResponse, unknown>({
    queryKey: newsQueryKeys.search(query, page, limit),
    queryFn: () => newsApi.searchNews(query, page, limit),
    enabled: !!query,
    keepPreviousData: true,
    staleTime: 1000 * 60 * 2,
    ...options
  });
};


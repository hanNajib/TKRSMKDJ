import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import * as NewsService from "../services/NewsService"

export const useNews = (params: NewsService.QueryParams) => {
  return useQuery({
    queryKey: ['news', params],
    queryFn: () => NewsService.getNews(params),
    staleTime: 5 * 60 * 1000,
  })
}

export const useCreateNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: NewsService.createNews,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['news'] }),
  })
}

export const useUpdateNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data}: {id: string, data: FormData}) => NewsService.updateNews(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['news'] }), 
  })
}

export const useDeleteNews = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => NewsService.deleteNews(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['news'] }),
  })
}
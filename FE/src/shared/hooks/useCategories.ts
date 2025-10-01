import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import * as CategoriesService from "../services/CategoriesService"

export const useCategories = () => {
    return useQuery({
        queryKey: ['categories'],
        queryFn: () => CategoriesService.getCategories(),
        staleTime: 10 * 60 * 1000,
    })
}

export const useCreateCategory = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (name: string) => CategoriesService.createCategory(name),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
    })
}

export const useUpdateCategory = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (data: { id: string; name: string }) => CategoriesService.updateCategory(data.id, data.name),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
    })
}

export const useDeleteCategory = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (id: string) => CategoriesService.deleteCategory(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['categories'] }),
    })
}

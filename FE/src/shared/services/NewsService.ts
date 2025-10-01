import { apiClient } from "../api/axiosClient";

export interface QueryParams {
    page: number;
    pageSize: number;
    sortBy: string;
    sortDir: string;
    s: string;
}

export const getNews = async (params: QueryParams) => {
    const response = await apiClient.get('/news', {
        params: { ...params }
    });
    return response.data;
}

export const getNewsById = async (id: string) => {
    const response = await apiClient.get(`/news/${id}`);
    return response.data;
}

export const getDraftNews = async () => {
    const response = await apiClient.get('/news/drafts');
    return response.data;
}

export const getMyNews = async (page: number, pageSize: number, sortBy: string, sortDir: string, s: string) => {
    const response = await apiClient.get('/news/my', {
        params: { page, pageSize, sortBy, sortDir, s }
    });
    return response.data;
}

export const createNews = async (data: FormData) => {
    const response = await apiClient.post('/news', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
}

export const updateNews = async (id: string, data: FormData) => {
    const response = await apiClient.put(`/news/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
}

export const deleteNews = async (id: string) => {
    const response = await apiClient.delete(`/news/${id}`);
    return response.data;
}
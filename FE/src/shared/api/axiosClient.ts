import axios from "axios";

export const axiosClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/',
    headers: {
        "Content-Type": "application/json"
    },
    withCredentials: true
});

export const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL + '/api'|| '/api',
    headers: {
        "Content-Type": "application/json",
    },
    withCredentials: true
});
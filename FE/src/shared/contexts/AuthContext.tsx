import { createContext, useCallback, useEffect, useState } from "react"
import { apiClient, axiosClient } from "../api/axiosClient";

interface User {
    id: number;
    name: string;
    email: string;
    role: Role;
    image: string;
}

type Role = "admin" | "reporter";
const AuthContext = createContext<{
    user: User | null;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}>({
    user: null,
    loading: false,
    error: null,
    login: async () => {},
    logout: async () => {},
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const fetchUser = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await apiClient.get('/auth/me');
            setUser(response.data);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch user');
            setUser(null);
        } finally {
            setLoading(false);
        }
    }, []);

    const login = async (email: string, password: string) => {
        setLoading(true);
        setError(null);

        try {
            await axiosClient.get('/sanctum/csrf-cookie');
            await apiClient.post('/auth/login', { email, password });
            await fetchUser();
        } catch (err: any) {
            setError(err.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    }

    const logout = async () => {
        setLoading(true);
        setError(null);

        try {
            await apiClient.post('/auth/logout');
            setUser(null);
        } catch (err: any) {
            setError(err.message || 'Failed to logout');
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchUser();
    }, [fetchUser]);

    return (
        <AuthContext.Provider value={{ user, loading, error, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider;
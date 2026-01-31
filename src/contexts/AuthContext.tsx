'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, UserResponse } from '@/lib/authService';

interface AuthContextType {
    user: UserResponse | null;
    loading: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [initialized, setInitialized] = useState(false);

    useEffect(() => {
        if (!initialized) {
            checkAuth();
            setInitialized(true);
        }
    }, [initialized]);

    const checkAuth = async () => {
        try {
            const userData = await authService.getCurrentUser();
            setUser(userData);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (username: string, password: string) => {
        await authService.login({ login: username, password });
        await checkAuth();
    };

    const logout = async () => {
        try {
            await authService.logout();
        } catch (error) {
            // Ignora erro de logout
        } finally {
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
// hooks/useErrorManagement.ts
import { useCallback } from 'react';
import { useBoardStore } from '../stores/boardStore';

export const useErrorManagement = () => {
    const { setError, error } = useBoardStore();

    const clearError = useCallback(() => {
        setError(null);
    }, [setError]);

    const setCustomError = useCallback((message: string) => {
        setError(message);
    }, [setError]);

    return {
        error,
        clearError,
        setCustomError
    };
};
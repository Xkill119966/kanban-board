// hooks/usePersistence.ts
import { useEffect } from 'react';
import { useBoardStore } from '../stores/boardStore';
import { useErrorManagement } from './useErrorManagement';
import { useStorageOperations } from './useStorageOperation';

export const usePersistence = () => {
    const { isLoading } = useBoardStore();
    const { error, clearError } = useErrorManagement();
    const { manualSave, retryLoad, loadFromStorage } = useStorageOperations();

    // Load data on mount
    useEffect(() => {
        loadFromStorage();
    }, [loadFromStorage]);

    return {
        isLoading,
        error,
        manualSave,
        retryLoad,
        clearError,
    };
};
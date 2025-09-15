// hooks/useStorageOperations.ts
import { useCallback } from 'react';
import { useBoardStore } from '../stores/boardStore';
import { handleOperationError } from '../utils';

export const useStorageOperations = () => {
    const { saveToStorage, loadFromStorage, setError } = useBoardStore();

    const manualSave = useCallback(async () => {
        try {
            saveToStorage();
            return { success: true, error: null };
        } catch (error) {
            const errorMessage = handleOperationError(error, setError);
            return { success: false, error: errorMessage };
        }
    }, [saveToStorage, setError]);

    const retryLoad = useCallback(() => {
        setError(null);
        loadFromStorage();
    }, [loadFromStorage, setError]);

    return {
        manualSave,
        retryLoad,
        saveToStorage,
        loadFromStorage
    };
};
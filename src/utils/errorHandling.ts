// utils/errorHandling.ts
import { StorageError } from './persistence';

export const getErrorMessage = (error: unknown): string => {
    if (error instanceof StorageError) {
        return `Storage error: ${error.message}`;
    }
    if (error instanceof Error) {
        return `Error: ${error.message}`;
    }
    return 'Failed to save board state';
};

export const handleOperationError = (error: unknown, setError: (message: string) => void): string => {
    const errorMessage = getErrorMessage(error);
    setError(errorMessage);
    return errorMessage;
};
import { BoardState } from '../types';

// Storage key for localStorage
export const STORAGE_KEY = 'kanban-board-state';

// Storage error types
export class StorageError extends Error {
  constructor(
    message: string,
    public readonly type: 'unavailable' | 'quota' | 'parse' | 'unknown'
  ) {
    super(message);
    this.name = 'StorageError';
  }
}

// Check if localStorage is available
export const isStorageAvailable = (): boolean => {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
};

// Serialize board state to JSON string
export const serializeBoardState = (state: BoardState): string => {
  try {
    return JSON.stringify({
      ...state,
      columns: state.columns.map((col) => ({
        ...col,
        createdAt: col.createdAt.toISOString(),
        updatedAt: col.updatedAt.toISOString(),
      })),
      tasks: state.tasks.map((task) => ({
        ...task,
        createdAt: task.createdAt.toISOString(),
        updatedAt: task.updatedAt.toISOString(),
      })),
      lastModified: state.lastModified.toISOString(),
    });
  } catch (error) {
    throw new StorageError(
      'Failed to serialize board state. Your data may be too large to save.',
      'unknown'
    );
  }
};

// Deserialize JSON string to board state
export const deserializeBoardState = (jsonString: string): BoardState => {
  try {
    const parsed = JSON.parse(jsonString);

    return {
      columns: parsed.columns.map((col: any) => ({
        ...col,
        createdAt: new Date(col.createdAt),
        updatedAt: new Date(col.updatedAt),
      })),
      tasks: parsed.tasks.map((task: any) => ({
        ...task,
        createdAt: new Date(task.createdAt),
        updatedAt: new Date(task.updatedAt),
      })),
      lastModified: new Date(parsed.lastModified),
    };
  } catch (error) {
    throw new StorageError(
      'Failed to parse saved board data. The saved data may be corrupted.',
      'parse'
    );
  }
};

// Save board state to localStorage
export const saveBoardState = (state: BoardState): void => {
  if (!isStorageAvailable()) {
    throw new StorageError(
      'Browser storage is not available. Your changes may not be saved.',
      'unavailable'
    );
  }

  try {
    const serialized = serializeBoardState(state);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    if (error instanceof StorageError) {
      throw error;
    }

    // Check if it's a quota exceeded error
    if (error instanceof DOMException && error.code === 22) {
      throw new StorageError(
        'Storage quota exceeded. Please delete some tasks to free up space.',
        'quota'
      );
    }

    throw new StorageError(
      'Failed to save board state. Please try again.',
      'unknown'
    );
  }
};

// Load board state from localStorage
export const loadBoardState = (): BoardState | null => {
  if (!isStorageAvailable()) {
    throw new StorageError(
      'Browser storage is not available. Unable to load your saved board.',
      'unavailable'
    );
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return null;
    }

    return deserializeBoardState(stored);
  } catch (error) {
    if (error instanceof StorageError) {
      throw error;
    }

    throw new StorageError(
      'Failed to load saved board data. The saved data may be corrupted.',
      'parse'
    );
  }
};

// Clear board state from localStorage
export const clearBoardState = (): void => {
  if (!isStorageAvailable()) {
    throw new StorageError('Browser storage is not available.', 'unavailable');
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    throw new StorageError('Failed to clear board state.', 'unknown');
  }
};

// Get storage usage information
export const getStorageInfo = (): { used: number; available: boolean } => {
  if (!isStorageAvailable()) {
    return { used: 0, available: false };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const used = stored ? new Blob([stored]).size : 0;

    return { used, available: true };
  } catch {
    return { used: 0, available: false };
  }
};

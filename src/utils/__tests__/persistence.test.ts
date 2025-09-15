import {
    saveBoardState,
    loadBoardState,
    clearBoardState,
    isStorageAvailable,
    serializeBoardState,
    deserializeBoardState,
    StorageError,
    STORAGE_KEY,
} from '../persistence';
import { BoardState } from '../../types';

// Mock localStorage
const localStorageMock = {
    getItem: jest.fn(),
    setItem: jest.fn(),
    removeItem: jest.fn(),
    clear: jest.fn(),
};

Object.defineProperty(window, 'localStorage', {
    value: localStorageMock,
});

describe('Persistence Utils', () => {
    const mockBoardState: BoardState = {
        columns: [
            {
                id: '1',
                title: 'To Do',
                position: 0,
                createdAt: new Date('2024-01-01'),
                updatedAt: new Date('2024-01-01'),
            },
        ],
        tasks: [
            {
                id: '1',
                title: 'Test Task',
                description: 'Test Description',
                columnId: '1',
                position: 0,
                createdAt: new Date('2024-01-01'),
                updatedAt: new Date('2024-01-01'),
            },
        ],
        lastModified: new Date('2024-01-01'),
    };

    beforeEach(() => {
        localStorageMock.getItem.mockClear();
        localStorageMock.setItem.mockClear();
        localStorageMock.removeItem.mockClear();
    });

    describe('isStorageAvailable', () => {
        it('should return true when localStorage is available', () => {
            expect(isStorageAvailable()).toBe(true);
        });

        it('should return false when localStorage throws an error', () => {
            localStorageMock.setItem.mockImplementationOnce(() => {
                throw new Error('Storage not available');
            });

            expect(isStorageAvailable()).toBe(false);
        });
    });

    describe('serializeBoardState', () => {
        it('should serialize board state to JSON string', () => {
            const serialized = serializeBoardState(mockBoardState);
            const parsed = JSON.parse(serialized);

            expect(parsed.columns[0].title).toBe('To Do');
            expect(parsed.tasks[0].title).toBe('Test Task');
            expect(typeof parsed.columns[0].createdAt).toBe('string');
        });
    });

    describe('deserializeBoardState', () => {
        it('should deserialize JSON string to board state', () => {
            const serialized = serializeBoardState(mockBoardState);
            const deserialized = deserializeBoardState(serialized);

            expect(deserialized.columns[0].title).toBe('To Do');
            expect(deserialized.tasks[0].title).toBe('Test Task');
            expect(deserialized.columns[0].createdAt).toBeInstanceOf(Date);
        });

        it('should throw StorageError for invalid JSON', () => {
            expect(() => {
                deserializeBoardState('invalid json');
            }).toThrow(StorageError);
        });
    });

    describe('saveBoardState', () => {
        it('should save board state to localStorage', () => {
            saveBoardState(mockBoardState);

            expect(localStorageMock.setItem).toHaveBeenCalledWith(
                STORAGE_KEY,
                expect.any(String)
            );
        });

        it('should throw StorageError when localStorage is not available', () => {
            localStorageMock.setItem.mockImplementationOnce(() => {
                throw new Error('Storage not available');
            });

            expect(() => {
                saveBoardState(mockBoardState);
            }).toThrow(StorageError);
        });
    });

    describe('loadBoardState', () => {
        it('should load board state from localStorage', () => {
            const serialized = serializeBoardState(mockBoardState);
            localStorageMock.getItem.mockReturnValueOnce(serialized);

            const loaded = loadBoardState();

            expect(loaded).toBeTruthy();
            expect(loaded!.columns[0].title).toBe('To Do');
            expect(localStorageMock.getItem).toHaveBeenCalledWith(STORAGE_KEY);
        });

        it('should return null when no data is stored', () => {
            localStorageMock.getItem.mockReturnValueOnce(null);

            const loaded = loadBoardState();

            expect(loaded).toBeNull();
        });

        it('should throw StorageError for invalid stored data', () => {
            localStorageMock.getItem.mockReturnValueOnce('invalid json');

            expect(() => {
                loadBoardState();
            }).toThrow(StorageError);
        });
    });

    describe('clearBoardState', () => {
        it('should clear board state from localStorage', () => {
            clearBoardState();

            expect(localStorageMock.removeItem).toHaveBeenCalledWith(STORAGE_KEY);
        });
    });
});
import { StateCreator } from 'zustand';
import { Column, Task, BoardState } from '../../types';
import { saveBoardState, loadBoardState, StorageError } from '../../utils/persistence';

export interface PersistenceSlice {
    loadFromStorage: () => void;
    saveToStorage: () => void;
}

export const createPersistenceSlice: StateCreator<
    PersistenceSlice & {
        columns: Column[];
        tasks: Task[];
        isLoading: boolean;
        error: string | null;
        setLoading: (loading: boolean) => void;
        setError: (error: string | null) => void;
    },
    [],
    [],
    PersistenceSlice
> = (set, get) => ({
    loadFromStorage: () => {
        set({ isLoading: true, error: null });

        try {
            const savedState = loadBoardState();
            if (savedState) {
                set({
                    columns: savedState.columns,
                    tasks: savedState.tasks,
                    isLoading: false,
                });
            } else {
                // No saved state, use defaults
                const defaultState = createDefaultBoardState();
                set({
                    ...defaultState,
                    isLoading: false,
                });
            }
        } catch (error) {
            console.error('Failed to load board state:', error);

            if (error instanceof StorageError) {
                set({
                    error: `Storage error: ${error.message}`,
                    isLoading: false,
                });

                if (error.type === 'unavailable') {
                    const defaultState = createDefaultBoardState();
                    set(defaultState);
                }
            } else {
                set({
                    error: 'Failed to load saved board state',
                    isLoading: false,
                });
            }
        }
    },

    saveToStorage: () => {
        const state = get();

        try {
            const boardState: BoardState = {
                columns: state.columns,
                tasks: state.tasks,
                lastModified: new Date(),
            };

            saveBoardState(boardState);
        } catch (error) {
            console.error('Failed to save board state:', error);

            if (error instanceof StorageError) {
                set({ error: `Save failed: ${error.message}` });
            } else {
                set({ error: 'Failed to save board state' });
            }
        }
    },
});

// Helper function for default state
const createDefaultBoardState = () => {
    const DEFAULT_COLUMNS = [
        { title: 'To Do', position: 0 },
        { title: 'In Progress', position: 1 },
        { title: 'Done', position: 2 },
    ];

    const now = new Date();
    const columns: Column[] = DEFAULT_COLUMNS.map((col, index) => ({
        id: crypto.randomUUID(),
        title: col.title,
        position: index,
        createdAt: now,
        updatedAt: now,
    }));

    // Create some sample tasks for testing
    const tasks: Task[] = [
        {
            id: crypto.randomUUID(),
            title: 'Design new homepage',
            description: 'Create wireframes and mockups for the new homepage design',
            columnId: columns[0].id,
            position: 0,
            createdAt: now,
            updatedAt: now,
        },
        {
            id: crypto.randomUUID(),
            title: 'Implement user authentication',
            description: 'Set up login and registration functionality',
            columnId: columns[0].id,
            position: 1,
            createdAt: now,
            updatedAt: now,
        },
        {
            id: crypto.randomUUID(),
            title: 'Fix responsive layout',
            description: 'Ensure the layout works properly on mobile devices',
            columnId: columns[1].id,
            position: 0,
            createdAt: now,
            updatedAt: now,
        },
        {
            id: crypto.randomUUID(),
            title: 'Deploy to production',
            description: 'Set up CI/CD pipeline and deploy the application',
            columnId: columns[2].id,
            position: 0,
            createdAt: now,
            updatedAt: now,
        },
    ];

    return {
        columns,
        tasks,
    };
};
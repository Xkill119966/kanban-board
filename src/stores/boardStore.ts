import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import {
    createColumnSlice,
    createTaskSlice,
    createUISlice,
    createPersistenceSlice,
    type ColumnSlice,
    type TaskSlice,
    type UISlice,
    type PersistenceSlice,
} from './slices';

// Combined store type
export type BoardStore = ColumnSlice & TaskSlice & UISlice & PersistenceSlice;

// Create the store with all slices
export const useBoardStore = create<BoardStore>()(
    devtools(
        (...args) => ({
            ...createColumnSlice(...args),
            ...createTaskSlice(...args),
            ...createUISlice(...args),
            ...createPersistenceSlice(...args),
        }),
        {
            name: 'kanban-board-store',
        }
    )
);
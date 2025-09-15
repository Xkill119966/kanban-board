import { StateCreator } from 'zustand';

export interface UISlice {
    isLoading: boolean;
    error: string | null;
    draggedTask: string | null;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setDraggedTask: (taskId: string | null) => void;
}

export const createUISlice: StateCreator<UISlice, [], [], UISlice> = (set) => ({
    isLoading: false,
    error: null,
    draggedTask: null,

    setLoading: (loading: boolean) => set({ isLoading: loading }),
    setError: (error: string | null) => set({ error }),
    setDraggedTask: (taskId: string | null) => set({ draggedTask: taskId }),
});
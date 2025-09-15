import { useBoardStore } from './boardStore';
import { Column, Task } from '../types';

// Column selectors
export const useColumns = () => useBoardStore(state => state.columns);
export const useSortedColumns = () =>
    useBoardStore(state => [...state.columns].sort((a, b) => a.position - b.position));

// Task selectors
export const useTasks = () => useBoardStore(state => state.tasks);
export const useTasksForColumn = (columnId: string) =>
    useBoardStore(state =>
        state.tasks
            .filter(task => task.columnId === columnId)
            .sort((a, b) => a.position - b.position)
    );

// UI selectors
export const useUIState = () => useBoardStore(state => ({
    isLoading: state.isLoading,
    error: state.error,
    draggedTask: state.draggedTask,
}));

// Action selectors
export const useColumnActions = () => useBoardStore(state => ({
    addColumn: state.addColumn,
    updateColumn: state.updateColumn,
    deleteColumn: state.deleteColumn,
}));

export const useTaskActions = () => useBoardStore(state => ({
    addTask: state.addTask,
    updateTask: state.updateTask,
    deleteTask: state.deleteTask,
    moveTask: state.moveTask,
    reorderTask: state.reorderTask,
}));

export const useUIActions = () => useBoardStore(state => ({
    setLoading: state.setLoading,
    setError: state.setError,
    setDraggedTask: state.setDraggedTask,
}));

export const usePersistenceActions = () => useBoardStore(state => ({
    loadFromStorage: state.loadFromStorage,
    saveToStorage: state.saveToStorage,
}));
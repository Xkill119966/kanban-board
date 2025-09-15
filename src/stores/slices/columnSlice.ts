import { StateCreator } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { Column, Task } from '../../types';
import { validateColumn } from '../../utils/validation';

export interface ColumnSlice {
  columns: Column[];
  addColumn: (title: string) => void;
  updateColumn: (id: string, updates: Partial<Column>) => void;
  deleteColumn: (id: string) => void;
}

export const createColumnSlice: StateCreator<
  ColumnSlice & {
    tasks: Task[];
    error: string | null;
    saveToStorage: () => void;
  },
  [],
  [],
  ColumnSlice
> = (set, get) => ({
  columns: [],

  addColumn: (title: string) => {
    const validation = validateColumn({ title });
    if (!validation.isValid) {
      set({ error: validation.errors.join('. ') });
      return;
    }

    const state = get();
    const now = new Date();
    const newColumn: Column = {
      id: uuidv4(),
      title: title.trim(),
      position: state.columns.length,
      createdAt: now,
      updatedAt: now,
    };

    set({
      columns: [...state.columns, newColumn],
      error: null,
    });

    setTimeout(() => get().saveToStorage(), 0);
  },

  updateColumn: (id: string, updates: Partial<Column>) => {
    const validation = validateColumn(updates);
    if (!validation.isValid) {
      set({ error: validation.errors.join('. ') });
      return;
    }

    const state = get();
    const now = new Date();

    // Check if column exists
    const columnExists = state.columns.some((col) => col.id === id);
    if (!columnExists) {
      set({ error: 'Column not found' });
      return;
    }

    set({
      columns: state.columns.map((col) =>
        col.id === id ? { ...col, ...updates, updatedAt: now } : col
      ),
      error: null,
    });

    setTimeout(() => get().saveToStorage(), 0);
  },

  deleteColumn: (id: string) => {
    const state = get();

    // Check if column exists
    const columnExists = state.columns.some((col) => col.id === id);
    if (!columnExists) {
      set({ error: 'Column not found' });
      return;
    }

    // Prevent deletion if it's the last column
    if (state.columns.length <= 1) {
      set({
        error:
          'Cannot delete the last column. You must have at least one column.',
      });
      return;
    }

    const columnTasks = state.tasks.filter((task) => task.columnId === id);

    let updatedTasks = state.tasks;
    if (columnTasks.length > 0) {
      // Move tasks to another column (prefer the first available column)
      const targetColumn = state.columns.find((col) => col.id !== id);
      if (targetColumn) {
        updatedTasks = state.tasks.map((task) =>
          task.columnId === id
            ? { ...task, columnId: targetColumn.id, updatedAt: new Date() }
            : task
        );
      } else {
        // Fallback: remove tasks if no target column found
        updatedTasks = state.tasks.filter((task) => task.columnId !== id);
      }
    }

    const remainingColumns = state.columns
      .filter((col) => col.id !== id)
      .map((col, index) => ({
        ...col,
        position: index,
        updatedAt: new Date(),
      }));

    set({
      columns: remainingColumns,
      tasks: updatedTasks,
      error: null,
    });

    setTimeout(() => get().saveToStorage(), 0);
  },
});

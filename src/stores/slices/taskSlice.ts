import { StateCreator } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import { Task } from '../../types';
import { validateTask } from '../../utils/validation';

export interface TaskSlice {
  tasks: Task[];
  addTask: (columnId: string, taskData: Partial<Task>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (taskId: string, targetColumnId: string, position: number) => void;
  reorderTask: (taskId: string, newPosition: number) => void;
}

export const createTaskSlice: StateCreator<
  TaskSlice & { error: string | null; saveToStorage: () => void },
  [],
  [],
  TaskSlice
> = (set, get) => ({
  tasks: [],

  addTask: (columnId: string, taskData) => {
    const validation = validateTask(taskData);
    if (!validation.isValid) {
      set({ error: validation.errors.join('. ') });
      return;
    }

    const state = get();
    const columnTasks = state.tasks.filter(
      (task) => task.columnId === columnId
    );
    const now = new Date();

    const newTask: Task = {
      id: uuidv4(),
      title: taskData.title?.trim() || '',
      description: taskData.description?.trim() || '',
      columnId,
      position: columnTasks.length,
      createdAt: now,
      updatedAt: now,
    };

    set({
      tasks: [...state.tasks, newTask],
      error: null,
    });

    setTimeout(() => get().saveToStorage(), 0);
  },

  updateTask: (id: string, updates: Partial<Task>) => {
    const validation = validateTask(updates);
    if (!validation.isValid) {
      set({ error: validation.errors.join('. ') });
      return;
    }

    const state = get();

    // Check if task exists
    const taskExists = state.tasks.some((task) => task.id === id);
    if (!taskExists) {
      set({ error: 'Task not found' });
      return;
    }

    const now = new Date();

    set({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates, updatedAt: now } : task
      ),
      error: null,
    });

    setTimeout(() => get().saveToStorage(), 0);
  },

  deleteTask: (id: string) => {
    const state = get();
    const task = state.tasks.find((t) => t.id === id);
    if (!task) {
      set({ error: 'Task not found' });
      return;
    }

    const updatedTasks = state.tasks
      .filter((t) => t.id !== id)
      .map((t) => {
        if (t.columnId === task.columnId && t.position > task.position) {
          return { ...t, position: t.position - 1, updatedAt: new Date() };
        }
        return t;
      });

    set({
      tasks: updatedTasks,
      error: null,
    });

    setTimeout(() => get().saveToStorage(), 0);
  },

  moveTask: (taskId: string, targetColumnId: string, position: number) => {
    const state = get();
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) {
      set({ error: 'Task not found' });
      return;
    }

    const now = new Date();
    let updatedTasks = [...state.tasks];

    // Remove task from current position
    updatedTasks = updatedTasks.filter((t) => t.id !== taskId);

    // Update positions in source column (if moving to different column)
    if (task.columnId !== targetColumnId) {
      updatedTasks = updatedTasks.map((t) => {
        if (t.columnId === task.columnId && t.position > task.position) {
          return { ...t, position: t.position - 1, updatedAt: now };
        }
        return t;
      });
    }

    // Update positions in target column
    updatedTasks = updatedTasks.map((t) => {
      if (t.columnId === targetColumnId && t.position >= position) {
        return { ...t, position: t.position + 1, updatedAt: now };
      }
      return t;
    });

    // Insert task at new position
    const movedTask = {
      ...task,
      columnId: targetColumnId,
      position,
      updatedAt: now,
    };

    updatedTasks.push(movedTask);

    set({
      tasks: updatedTasks,
      error: null,
    });

    setTimeout(() => get().saveToStorage(), 0);
  },

  reorderTask: (taskId: string, newPosition: number) => {
    const state = get();
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) {
      set({ error: 'Task not found' });
      return;
    }

    get().moveTask(taskId, task.columnId, newPosition);
  },
});

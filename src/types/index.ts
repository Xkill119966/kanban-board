// Core data types
export interface Column {
    id: string;
    title: string;
    position: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface Task {
    id: string;
    title: string;
    description: string;
    columnId: string;
    position: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface BoardState {
    columns: Column[];
    tasks: Task[];
    lastModified: Date;
}

// Store interfaces
export interface BoardStore {
    // Data state
    columns: Column[];
    tasks: Task[];

    // UI state
    isLoading: boolean;
    error: string | null;
    draggedTask: string | null;

    // Actions
    addColumn: (title: string) => void;
    updateColumn: (id: string, updates: Partial<Column>) => void;
    deleteColumn: (id: string) => void;
    addTask: (columnId: string, task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'position' | 'columnId'>) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    moveTask: (taskId: string, targetColumnId: string, position: number) => void;
    reorderTask: (taskId: string, newPosition: number) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setDraggedTask: (taskId: string | null) => void;
    loadFromStorage: () => void;
    saveToStorage: () => void;
}

// Component prop interfaces
export interface BoardContainerProps {
    className?: string;
}

export interface ColumnProps {
    column: Column;
    tasks: Task[];
}

export interface TaskProps {
    task: Task;
    isDragging?: boolean;
}

// Error handling types
export interface ErrorState {
    type: 'storage' | 'validation' | 'state' | 'network';
    message: string;
    recoverable: boolean;
    timestamp: Date;
}

// Drag and drop types
export interface DragEndEvent {
    active: { id: string };
    over: { id: string } | null;
}
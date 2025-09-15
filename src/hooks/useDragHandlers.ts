import { useCallback, useState } from 'react';
import { DragStartEvent, DragOverEvent, DragEndEvent } from '@dnd-kit/core';
import { useBoardStore } from '../stores/boardStore';

export const useDragHandlers = () => {
    const { tasks, columns, moveTask, setDraggedTask } = useBoardStore();
    const [activeTask, setActiveTask] = useState<any>(null);

    const handleDragStart = useCallback((event: DragStartEvent) => {
        console.log('Drag started:', event.active.id);
        const task = tasks.find(t => t.id === event.active.id);
        if (task) {
            console.log('Found task for drag:', task.title);
            setActiveTask(task);
            setDraggedTask(task.id);
        }
    }, [tasks, setDraggedTask]);

    const handleDragOver = useCallback((event: DragOverEvent) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        console.log('Drag over:', { activeId: active.id, overId: over.id });

        const activeTask = tasks.find(t => t.id === active.id);
        if (!activeTask) return;

        // Check if dragging over a column
        const overColumn = columns.find(col => col.id === over.id);
        if (overColumn && activeTask.columnId !== overColumn.id) {
            console.log('Moving to different column:', overColumn.title);
            const columnTasks = tasks.filter(t => t.columnId === overColumn.id);
            moveTask(activeTask.id, overColumn.id, columnTasks.length);
        }

        // Check if dragging over another task
        const overTask = tasks.find(t => t.id === over.id);
        if (overTask && activeTask.columnId === overTask.columnId && activeTask.id !== overTask.id) {
            const columnTasks = tasks
                .filter(t => t.columnId === activeTask.columnId)
                .sort((a, b) => a.position - b.position);

            const activeIndex = columnTasks.findIndex(t => t.id === activeTask.id);
            const overIndex = columnTasks.findIndex(t => t.id === overTask.id);

            if (activeIndex !== overIndex) {
                console.log('Reordering within column:', { activeIndex, overIndex });
                moveTask(activeTask.id, activeTask.columnId, overIndex);
            }
        }
    }, [tasks, columns, moveTask]);

    const handleDragEnd = useCallback((event: DragEndEvent) => {
        console.log('Drag ended:', event.active.id);
        setActiveTask(null);
        setDraggedTask(null);
    }, [setDraggedTask]);

    return {
        handleDragStart,
        handleDragOver,
        handleDragEnd,
        activeTask
    };
};
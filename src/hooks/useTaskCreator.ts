import { useState, useRef, useCallback } from 'react';
import { useBoardStore } from '../stores/boardStore';

export const useTaskCreator = (columnId: string) => {
    const { addTask } = useBoardStore();
    const [isAddingTask, setIsAddingTask] = useState(false);
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [newTaskDescription, setNewTaskDescription] = useState('');
    const taskTitleInputRef = useRef<HTMLInputElement>(null);

    const startAddTask = useCallback(() => {
        setIsAddingTask(true);
        setNewTaskTitle('');
        setNewTaskDescription('');
    }, []);

    const saveTask = useCallback(() => {
        const trimmedTitle = newTaskTitle.trim();
        if (trimmedTitle) {
            addTask(columnId, {
                title: trimmedTitle,
                description: newTaskDescription.trim(),
            });
            setNewTaskTitle('');
            setNewTaskDescription('');
            setIsAddingTask(false);
        }
    }, [newTaskTitle, newTaskDescription, columnId, addTask]);

    const cancelAddTask = useCallback(() => {
        setNewTaskTitle('');
        setNewTaskDescription('');
        setIsAddingTask(false);
    }, []);

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            saveTask();
        } else if (e.key === 'Escape') {
            cancelAddTask();
        }
    }, [saveTask, cancelAddTask]);

    return {
        isAddingTask,
        newTaskTitle,
        setNewTaskTitle,
        newTaskDescription,
        setNewTaskDescription,
        taskTitleInputRef,
        startAddTask,
        saveTask,
        cancelAddTask,
        handleKeyDown,
    };
};
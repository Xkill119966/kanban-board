import { useState, useRef, useEffect } from 'react';
import { useBoardStore } from '../stores/boardStore';

export const useTaskEditor = (taskId: string, initialTitle: string, initialDescription: string) => {
    const { updateTask } = useBoardStore();
    const [isEditing, setIsEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(initialTitle);
    const [editDescription, setEditDescription] = useState(initialDescription);
    const titleInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (isEditing && titleInputRef.current) {
            titleInputRef.current.focus();
            titleInputRef.current.select();
        }
    }, [isEditing]);

    const startEdit = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setEditTitle(initialTitle);
        setEditDescription(initialDescription);
        setIsEditing(true);
    };

    const saveEdit = () => {
        const trimmedTitle = editTitle.trim();
        const trimmedDescription = editDescription.trim();

        if (trimmedTitle && (trimmedTitle !== initialTitle || trimmedDescription !== initialDescription)) {
            updateTask(taskId, {
                title: trimmedTitle,
                description: trimmedDescription,
            });
        }
        setIsEditing(false);
    };

    const cancelEdit = () => {
        setEditTitle(initialTitle);
        setEditDescription(initialDescription);
        setIsEditing(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            saveEdit();
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    };

    return {
        isEditing,
        editTitle,
        setEditTitle,
        editDescription,
        setEditDescription,
        titleInputRef,
        startEdit,
        saveEdit,
        cancelEdit,
        handleKeyDown
    };
};
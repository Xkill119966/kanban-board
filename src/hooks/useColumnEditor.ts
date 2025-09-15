import { useState, useRef, useCallback } from 'react';
import { useBoardStore } from '../stores/boardStore';

export const useColumnEditor = (columnId: string, initialTitle: string) => {
    const { updateColumn } = useBoardStore();
    const [isEditingTitle, setIsEditingTitle] = useState(false);
    const [editTitle, setEditTitle] = useState(initialTitle);
    const titleInputRef = useRef<HTMLInputElement>(null);

    const startEdit = useCallback(() => {
        setEditTitle(initialTitle);
        setIsEditingTitle(true);
    }, [initialTitle]);

    const saveTitle = useCallback(() => {
        const trimmedTitle = editTitle.trim();
        if (trimmedTitle && trimmedTitle !== initialTitle) {
            updateColumn(columnId, { title: trimmedTitle });
        }
        setIsEditingTitle(false);
    }, [editTitle, initialTitle, columnId, updateColumn]);

    const cancelEdit = useCallback(() => {
        setEditTitle(initialTitle);
        setIsEditingTitle(false);
    }, [initialTitle]);

    const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            saveTitle();
        } else if (e.key === 'Escape') {
            cancelEdit();
        }
    }, [saveTitle, cancelEdit]);

    return {
        isEditingTitle,
        editTitle,
        setEditTitle,
        titleInputRef,
        startEdit,
        saveTitle,
        cancelEdit,
        handleKeyDown,
    };
};
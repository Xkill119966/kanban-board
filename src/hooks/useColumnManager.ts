import { useState } from 'react';
import { useBoardStore } from '../stores/boardStore';

export const useColumnManager = () => {
    const { addColumn } = useBoardStore();
    const [isAddingColumn, setIsAddingColumn] = useState(false);
    const [newColumnTitle, setNewColumnTitle] = useState('');

    const startAddColumn = () => {
        setIsAddingColumn(true);
        setNewColumnTitle('');
    };

    const saveColumn = () => {
        const trimmedTitle = newColumnTitle.trim();
        if (trimmedTitle) {
            addColumn(trimmedTitle);
            setNewColumnTitle('');
            setIsAddingColumn(false);
        }
    };

    const cancelAddColumn = () => {
        setNewColumnTitle('');
        setIsAddingColumn(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            saveColumn();
        } else if (e.key === 'Escape') {
            cancelAddColumn();
        }
    };

    return {
        isAddingColumn,
        newColumnTitle,
        setNewColumnTitle,
        startAddColumn,
        saveColumn,
        cancelAddColumn,
        handleKeyDown
    };
};
import React from 'react';
import { Button } from './ui';

interface ColumnHeaderProps {
    title: string;
    taskCount: number;
    isEditingTitle: boolean;
    editTitle: string;
    setEditTitle: (title: string) => void;
    titleInputRef: React.RefObject<HTMLInputElement | null>;
    onStartEdit: () => void;
    onSaveTitle: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
    onDeleteColumn: () => void;
}

export const ColumnHeader: React.FC<ColumnHeaderProps> = ({
    title,
    taskCount,
    isEditingTitle,
    editTitle,
    setEditTitle,
    titleInputRef,
    onStartEdit,
    onSaveTitle,
    onKeyDown,
    onDeleteColumn
}) => (
    <div className="p-4 sm:p-6 pb-3 sm:pb-4 border-b border-gray-100 flex justify-between items-center">
        {isEditingTitle ? (
            <div className="flex-1">
                <input
                    ref={titleInputRef}
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    onKeyDown={onKeyDown}
                    onBlur={onSaveTitle}
                    className="w-full p-2 border-2 border-primary-600 rounded text-xl font-semibold bg-white focus:outline-none"
                    maxLength={50}
                />
            </div>
        ) : (
            <h2
                className="text-lg sm:text-xl font-semibold text-gray-800 cursor-pointer p-2 rounded transition-colors hover:bg-primary-100 m-0"
                onClick={onStartEdit}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onStartEdit();
                    }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Column: ${title}. Click to edit.`}
            >
                {title}
            </h2>
        )}

        <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                {taskCount} task{taskCount === 1 ? '' : 's'}
            </span>
            <Button
                variant="ghost"
                size="xs"
                onClick={onDeleteColumn}
                aria-label="Delete column"
                className="p-1 min-w-0 hover:text-red-500 hover:bg-red-50"
            >
                ✕
            </Button>
        </div>
    </div>
);
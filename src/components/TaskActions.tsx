import React from 'react';
import { Button } from './ui';

interface TaskActionsProps {
    hasDescription: boolean;
    showDescription: boolean;
    onToggleDescription: () => void;
    onEdit: (e: React.MouseEvent) => void;
    onDelete: () => void;
}

export const TaskActions: React.FC<TaskActionsProps> = ({
    hasDescription,
    showDescription,
    onToggleDescription,
    onEdit,
    onDelete
}) => (
    <div className="flex gap-1 ml-2">
        {hasDescription && (
            <Button
                variant="ghost"
                size="xs"
                onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    onToggleDescription();
                }}
                onTouchStart={(e) => e.stopPropagation()}
                aria-label={showDescription ? 'Hide description' : 'Show description'}
                className="p-1 min-w-0 touch-manipulation"
            >
                {showDescription ? '▼' : '▶'}
            </Button>
        )}
        <Button
            variant="ghost"
            size="xs"
            onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onEdit(e);
            }}
            onTouchStart={(e) => e.stopPropagation()}
            aria-label="Edit task"
            className="p-1 min-w-0 touch-manipulation"
        >
            ✏️
        </Button>
        <Button
            variant="ghost"
            size="xs"
            onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onDelete();
            }}
            onTouchStart={(e) => e.stopPropagation()}
            aria-label="Delete task"
            className="p-1 min-w-0 hover:text-red-500 hover:bg-red-50 touch-manipulation"
        >
            ✕
        </Button>
    </div>
);
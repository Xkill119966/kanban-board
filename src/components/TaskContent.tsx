import React from 'react';
import { TaskActions } from './TaskActions';

interface TaskContentProps {
    title: string;
    description: string;
    createdAt: Date;
    updatedAt: Date;
    showDescription: boolean;
    onToggleDescription: () => void;
    onEdit: (e: React.MouseEvent) => void;
    onDelete: () => void;
}

export const TaskContent: React.FC<TaskContentProps> = ({
    title,
    description,
    createdAt,
    updatedAt,
    showDescription,
    onToggleDescription,
    onEdit,
    onDelete
}) => (
    <div className="flex-1">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-sm sm:text-base font-medium text-gray-800 m-0 leading-snug flex-1">
                {title}
            </h3>
            <TaskActions
                hasDescription={!!description}
                showDescription={showDescription}
                onToggleDescription={onToggleDescription}
                onEdit={onEdit}
                onDelete={onDelete}
            />
        </div>

        {description && showDescription && (
            <div className="mb-2 p-2 bg-gray-50 rounded border-l-3 border-primary-600">
                <p className="text-sm text-gray-600 leading-snug m-0">{description}</p>
            </div>
        )}

        <div className="flex flex-col gap-1 text-xs text-gray-400 mt-2">
            <span>Created: {createdAt.toLocaleDateString()}</span>
            {updatedAt.getTime() !== createdAt.getTime() && (
                <span>Updated: {updatedAt.toLocaleDateString()}</span>
            )}
        </div>
    </div>
);
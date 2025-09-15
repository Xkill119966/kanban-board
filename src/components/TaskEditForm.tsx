import React from 'react';
import { Button } from './ui';

interface TaskEditFormProps {
    editTitle: string;
    setEditTitle: (title: string) => void;
    editDescription: string;
    setEditDescription: (description: string) => void;
    titleInputRef: React.RefObject<HTMLInputElement | null>;
    onSave: () => void;
    onCancel: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
    isCurrentlyDragging: boolean;
}

export const TaskEditForm: React.FC<TaskEditFormProps> = ({
    editTitle,
    setEditTitle,
    editDescription,
    setEditDescription,
    titleInputRef,
    onSave,
    onCancel,
    onKeyDown,
    isCurrentlyDragging
}) => (
    <div className={`bg-white border border-primary-600 rounded-lg p-3 sm:p-4 cursor-default ${isCurrentlyDragging ? 'opacity-50 rotate-1 shadow-lg' : ''}`}>
        <div className="w-full">
            <input
                ref={titleInputRef}
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={onKeyDown}
                className="w-full p-3 sm:p-2 border border-gray-200 rounded text-base sm:text-sm mb-2 font-medium focus:outline-none focus:border-primary-600 transition-colors mobile-input"
                placeholder="Task title..."
                maxLength={100}
            />

            <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                onKeyDown={onKeyDown}
                className="w-full p-3 sm:p-2 border border-gray-200 rounded text-base sm:text-sm mb-2 resize-vertical min-h-[80px] sm:min-h-[60px] font-inherit focus:outline-none focus:border-primary-600 transition-colors mobile-input"
                placeholder="Task description (optional)..."
                maxLength={500}
                rows={3}
            />

            <div className="flex gap-2">
                <Button
                    variant="primary"
                    size="xs"
                    onClick={onSave}
                    disabled={!editTitle.trim()}
                >
                    Save
                </Button>
                <Button
                    variant="secondary"
                    size="xs"
                    onClick={onCancel}
                >
                    Cancel
                </Button>
            </div>
        </div>
    </div>
);
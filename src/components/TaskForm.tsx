import React from 'react';
import { Button } from './ui';

interface TaskFormProps {
    newTaskTitle: string;
    setNewTaskTitle: (title: string) => void;
    newTaskDescription: string;
    setNewTaskDescription: (description: string) => void;
    taskTitleInputRef: React.RefObject<HTMLInputElement | null>;
    onSave: () => void;
    onCancel: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({
    newTaskTitle,
    setNewTaskTitle,
    newTaskDescription,
    setNewTaskDescription,
    taskTitleInputRef,
    onSave,
    onCancel,
    onKeyDown
}) => (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <input
            ref={taskTitleInputRef}
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={onKeyDown}
            className="w-full p-3 sm:p-2 border border-gray-200 rounded text-base sm:text-sm mb-2 focus:outline-none focus:border-primary-600 transition-colors mobile-input"
            placeholder="Task title..."
            maxLength={100}
        />
        <textarea
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
            onKeyDown={onKeyDown}
            className="w-full p-3 sm:p-2 border border-gray-200 rounded text-base sm:text-sm mb-2 resize-vertical min-h-[80px] sm:min-h-[60px] focus:outline-none focus:border-primary-600 transition-colors mobile-input"
            placeholder="Task description (optional)..."
            maxLength={500}
            rows={2}
        />
        <div className="flex gap-2">
            <Button
                variant="primary"
                size="xs"
                onClick={onSave}
                disabled={!newTaskTitle.trim()}
            >
                Add Task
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
);
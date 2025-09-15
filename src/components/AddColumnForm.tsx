import React from 'react';
import { Button } from './ui';

interface AddColumnFormProps {
    newColumnTitle: string;
    setNewColumnTitle: (title: string) => void;
    onSave: () => void;
    onCancel: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
}

export const AddColumnForm: React.FC<AddColumnFormProps> = ({
    newColumnTitle,
    setNewColumnTitle,
    onSave,
    onCancel,
    onKeyDown
}) => (
    <div className="bg-white rounded-xl p-6 shadow-md">
        <input
            type="text"
            value={newColumnTitle}
            onChange={(e) => setNewColumnTitle(e.target.value)}
            onKeyDown={onKeyDown}
            className="w-full p-3 border-2 border-gray-200 rounded-lg text-base mb-4 focus:outline-none focus:border-primary-600 transition-colors mobile-input"
            placeholder="Column title..."
            maxLength={50}
            autoFocus
        />
        <div className="flex gap-2">
            <Button
                variant="primary"
                size="sm"
                onClick={onSave}
                disabled={!newColumnTitle.trim()}
            >
                Add Column
            </Button>
            <Button
                variant="secondary"
                size="sm"
                onClick={onCancel}
            >
                Cancel
            </Button>
        </div>
    </div>
);
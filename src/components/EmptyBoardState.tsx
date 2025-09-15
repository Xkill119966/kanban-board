import React from 'react';
import { Button } from './ui';

interface EmptyBoardStateProps {
    onAddColumn: () => void;
}

export const EmptyBoardState: React.FC<EmptyBoardStateProps> = ({ onAddColumn }) => (
    <div className="text-center py-8 sm:py-16 px-4 sm:px-8 text-gray-600">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">
            Welcome to your Kanban Board!
        </h2>
        <p className="text-base sm:text-lg mb-6 sm:mb-8">Get started by adding your first column.</p>
        <Button
            variant="primary"
            size="md"
            onClick={onAddColumn}
            className="bg-gradient-to-r from-primary-600 to-purple-600 hover:from-primary-700 hover:to-purple-700 transition-transform hover:-translate-y-0.5"
        >
            Add Your First Column
        </Button>
    </div>
);
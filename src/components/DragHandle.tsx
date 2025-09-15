import React from 'react';

export const DragHandle: React.FC = () => (
    <div
        className="text-gray-400 p-1 rounded transition-all duration-200 select-none text-sm hover:text-primary-600 hover:bg-primary-50 flex items-center justify-center pointer-events-none"
        aria-label="Drag indicator"
    >
        ⋮⋮
    </div>
);
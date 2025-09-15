import React from 'react';

interface MobileDragHandleProps {
    isDragging?: boolean;
}

export const MobileDragHandle: React.FC<MobileDragHandleProps> = ({ isDragging = false }) => (
    <div
        className={`
            flex flex-col items-center justify-center p-2 rounded transition-all duration-200 
            text-gray-400 hover:text-primary-600 hover:bg-primary-50 
            touch-manipulation select-none cursor-grab
            ${isDragging ? 'text-primary-600 bg-primary-50' : ''}
            sm:hidden
        `}
        aria-label="Drag to move task"
    >
        <div className="flex flex-col gap-0.5">
            <div className="w-1 h-1 bg-current rounded-full"></div>
            <div className="w-1 h-1 bg-current rounded-full"></div>
            <div className="w-1 h-1 bg-current rounded-full"></div>
        </div>
        <div className="flex flex-col gap-0.5 ml-1">
            <div className="w-1 h-1 bg-current rounded-full"></div>
            <div className="w-1 h-1 bg-current rounded-full"></div>
            <div className="w-1 h-1 bg-current rounded-full"></div>
        </div>
    </div>
);
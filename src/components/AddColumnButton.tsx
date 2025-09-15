import React from 'react';
import { Button } from './ui';

interface AddColumnButtonProps {
    onClick: () => void;
}

export const AddColumnButton: React.FC<AddColumnButtonProps> = ({ onClick }) => (
    <Button
        variant="dashed"
        size="md"
        onClick={onClick}
        fullWidth
        className="p-4 min-h-[120px] rounded-xl"
    >
        + Add Column
    </Button>
);
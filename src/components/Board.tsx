import React, { useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  TouchSensor,
  useSensor,
  useSensors,
  rectIntersection,
} from '@dnd-kit/core';
import { BoardContainerProps } from '../types';
import { useBoardStore } from '../stores/boardStore';
import { useDragHandlers } from '../hooks/useDragHandlers';
import { useColumnManager } from '../hooks/useColumnManager';

import { Column } from './Column';
import { Task } from './Task';
import { AddColumnForm } from './AddColumnForm';
import { AddColumnButton } from './AddColumnButton';
import { EmptyBoardState } from './EmptyBoardState';

export const BoardContainer: React.FC<BoardContainerProps> = ({
  className = '',
}) => {
  const { columns, tasks } = useBoardStore();

  // Custom hooks for separated concerns
  const { handleDragStart, handleDragOver, handleDragEnd, activeTask } =
    useDragHandlers();
  const {
    isAddingColumn,
    newColumnTitle,
    setNewColumnTitle,
    startAddColumn,
    saveColumn,
    cancelAddColumn,
    handleKeyDown,
  } = useColumnManager();

  // Configure sensors for drag and drop
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 200,
        tolerance: 8,
      },
    })
  );

  // Memoized computed values
  const sortedColumns = useMemo(
    () => [...columns].sort((a, b) => a.position - b.position),
    [columns]
  );

  // Memoize the task filtering function to prevent unnecessary re-renders
  const getTasksForColumn = useMemo(() => {
    return (columnId: string) =>
      tasks.filter((task) => task.columnId === columnId);
  }, [tasks]);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={rectIntersection}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className={`h-full min-h-screen ${className}`}>
        {/* Responsive Container - Mobile: Stack, Desktop: Horizontal Scroll */}
        <div className="flex flex-col lg:flex-row lg:overflow-x-auto gap-4 sm:gap-6 p-4 sm:p-6 min-h-full custom-scrollbar">
          {/* Columns - Responsive Layout */}
          {sortedColumns.map((column) => (
            <Column
              key={column.id}
              column={column}
              tasks={getTasksForColumn(column.id)}
            />
          ))}

          {/* Add Column Section - Responsive Width */}
          <div className="w-full lg:min-w-[280px] lg:w-[280px] xl:min-w-[320px] xl:w-[320px] flex-shrink-0">
            {isAddingColumn ? (
              <AddColumnForm
                newColumnTitle={newColumnTitle}
                setNewColumnTitle={setNewColumnTitle}
                onSave={saveColumn}
                onCancel={cancelAddColumn}
                onKeyDown={handleKeyDown}
              />
            ) : (
              <AddColumnButton onClick={startAddColumn} />
            )}
          </div>
        </div>

        {/* Empty State - Centered and Responsive */}
        {columns.length === 0 && (
          <EmptyBoardState onAddColumn={startAddColumn} />
        )}
      </div>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeTask ? <Task task={activeTask} isDragging={true} /> : null}
      </DragOverlay>
    </DndContext>
  );
};

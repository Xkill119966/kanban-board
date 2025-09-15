import React, { useMemo } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { ColumnProps } from '../types';
import { useBoardStore } from '../stores/boardStore';
import { useColumnEditor } from '../hooks/useColumnEditor';
import { useTaskCreator } from '../hooks/useTaskCreator';
import { Task } from './Task';
import { ColumnHeader } from './ColumnHeader';
import { TaskForm } from './TaskForm';
import { Button } from './ui';

export const Column: React.FC<ColumnProps> = React.memo(({ column, tasks }) => {
  const { deleteColumn, draggedTask } = useBoardStore();

  // Custom hooks for separated concerns
  const columnEditor = useColumnEditor(column.id, column.title);
  const taskCreator = useTaskCreator(column.id);

  // Set up droppable
  const { isOver, setNodeRef } = useDroppable({
    id: column.id,
  });

  // Memoized computed values
  const sortedTasks = useMemo(() =>
    [...tasks].sort((a, b) => a.position - b.position),
    [tasks]
  );

  const taskIds = useMemo(() =>
    sortedTasks.map(task => task.id),
    [sortedTasks]
  );

  // Column deletion handler
  const handleDeleteColumn = () => {
    const taskCount = tasks.length;
    let confirmMessage = 'Are you sure you want to delete this column?';

    if (taskCount > 0) {
      confirmMessage += ` It contains ${taskCount} task${taskCount === 1 ? '' : 's'} that will be moved to another column or deleted.`;
    }

    if (window.confirm(confirmMessage)) {
      deleteColumn(column.id);
    }
  };

  // Dynamic styling based on drag state - Responsive
  const columnClasses = `
        bg-white rounded-xl shadow-md 
        min-h-[400px] sm:min-h-[500px] 
        w-full lg:min-w-[280px] lg:w-[280px] xl:min-w-[320px] xl:w-[320px]
        flex flex-col transition-all duration-200
        ${isOver ? 'bg-primary-50 border-2 border-primary-600' : ''}
        ${draggedTask ? 'opacity-80' : ''}
    `.trim();

  return (
    <div ref={setNodeRef} className={columnClasses}>
      <ColumnHeader
        title={column.title}
        taskCount={tasks.length}
        isEditingTitle={columnEditor.isEditingTitle}
        editTitle={columnEditor.editTitle}
        setEditTitle={columnEditor.setEditTitle}
        titleInputRef={columnEditor.titleInputRef}
        onStartEdit={columnEditor.startEdit}
        onSaveTitle={columnEditor.saveTitle}
        onKeyDown={columnEditor.handleKeyDown}
        onDeleteColumn={handleDeleteColumn}
      />

      <div className="flex-1 p-4 pt-6 flex flex-col">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          <div className="flex-1 flex flex-col gap-3 mb-4 min-h-[200px]">
            {sortedTasks.map((task) => (
              <Task key={task.id} task={task} />
            ))}
          </div>
        </SortableContext>

        {taskCreator.isAddingTask ? (
          <TaskForm
            newTaskTitle={taskCreator.newTaskTitle}
            setNewTaskTitle={taskCreator.setNewTaskTitle}
            newTaskDescription={taskCreator.newTaskDescription}
            setNewTaskDescription={taskCreator.setNewTaskDescription}
            taskTitleInputRef={taskCreator.taskTitleInputRef}
            onSave={taskCreator.saveTask}
            onCancel={taskCreator.cancelAddTask}
            onKeyDown={taskCreator.handleKeyDown}
          />
        ) : (
          <Button
            variant="dashed"
            size="sm"
            onClick={taskCreator.startAddTask}
            fullWidth
            className="p-3"
          >
            + Add Task
          </Button>
        )}
      </div>
    </div>
  );
});
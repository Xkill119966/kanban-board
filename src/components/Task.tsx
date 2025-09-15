import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskProps } from '../types';
import { useBoardStore } from '../stores/boardStore';
import { useTaskEditor } from '../hooks/useTaskEditor';
import { TaskEditForm } from './TaskEditForm';
import { TaskContent } from './TaskContent';
import { DragHandle } from './DragHandle';
import { MobileDragHandle } from './MobileDragHandle';

export const Task: React.FC<TaskProps> = React.memo(({ task, isDragging = false }) => {
  const { deleteTask, draggedTask } = useBoardStore();
  const [showDescription, setShowDescription] = useState(false);

  const taskEditor = useTaskEditor(task.id, task.title, task.description);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isDraggingFromKit,
  } = useSortable({
    id: task.id,
    disabled: taskEditor.isEditing,
  });

  const isCurrentlyDragging = isDragging || isDraggingFromKit || draggedTask === task.id;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  const toggleDescription = () => {
    setShowDescription(!showDescription);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    taskEditor.startEdit(e);
  };

  if (taskEditor.isEditing) {
    return (
      <TaskEditForm
        editTitle={taskEditor.editTitle}
        setEditTitle={taskEditor.setEditTitle}
        editDescription={taskEditor.editDescription}
        setEditDescription={taskEditor.setEditDescription}
        titleInputRef={taskEditor.titleInputRef}
        onSave={taskEditor.saveEdit}
        onCancel={taskEditor.cancelEdit}
        onKeyDown={taskEditor.handleKeyDown}
        isCurrentlyDragging={isCurrentlyDragging}
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border border-gray-200 rounded-lg p-3 sm:p-4 transition-all duration-200 relative flex justify-between items-start gap-2 hover:border-primary-600 hover:shadow-md ${isCurrentlyDragging ? 'opacity-50 rotate-1 shadow-lg' : ''} cursor-grab hover:-translate-y-0.5 touch-manipulation select-none mobile-drag-task`}
      onDoubleClick={taskEditor.startEdit}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          taskEditor.startEdit();
        }
      }}
      aria-label={`Task: ${task.title}. Long press to drag or double-click to edit.`}
      {...listeners}
      {...attributes}
    >
      <TaskContent
        title={task.title}
        description={task.description}
        createdAt={task.createdAt}
        updatedAt={task.updatedAt}
        showDescription={showDescription}
        onToggleDescription={toggleDescription}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      {/* Mobile drag handle */}
      <div className="sm:hidden">
        <MobileDragHandle isDragging={isCurrentlyDragging} />
      </div>
      {/* Desktop drag handle */}
      <div className="hidden sm:block">
        <DragHandle />
      </div>
    </div>
  );
});
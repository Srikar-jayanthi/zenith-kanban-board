import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { format, parseISO, isPast } from 'date-fns';
import { Calendar, Edit3, Trash2, AlertCircle } from 'lucide-react';

/**
 * TaskCard component representing a draggable task card.
 * Registers as a draggable element via dnd-kit.
 * 
 * Props:
 *  - task: Object - task data (id, title, description, priority, dueDate, status)
 *  - onEdit: Function - edit handler (opens edit modal)
 *  - onDelete: Function - delete handler
 */
export function TaskCard({ task, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
    data: {
      status: task.status,
    }
  });

  // Calculate position transform for fluid drag animation
  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.3 : undefined,
    zIndex: isDragging ? 50 : undefined,
  };

  // Safe date formatting helper
  const getFormattedDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      return format(parseISO(dateStr), 'MMM d, yyyy');
    } catch (e) {
      return dateStr;
    }
  };

  // Determine if a task is overdue
  const isOverdue = task.dueDate && task.status !== 'done' && isPast(parseISO(task.dueDate));

  // Determine styles for priority badge
  const getPriorityBadgeStyles = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30 priority-high-glow';
      case 'medium':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30 priority-medium-glow';
      case 'low':
      default:
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30 priority-low-glow';
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      data-testid={`task-card-${task.id}`}
      {...attributes}
      {...listeners}
      className={`glass-card rounded-xl p-4 border border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/60 hover:border-slate-700/80 transition-all duration-200 cursor-grab active:cursor-grabbing group select-none relative ${
        isDragging ? 'shadow-2xl ring-2 ring-indigo-500/30' : 'shadow-md'
      }`}
    >
      {/* Top Section: Priority & Actions */}
      <div className="flex justify-between items-start gap-2 mb-3">
        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md border ${getPriorityBadgeStyles(task.priority)}`}>
          {task.priority}
        </span>
        
        {/* Actions Menu */}
        <div className="flex items-center gap-1 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            data-testid="edit-task-button"
            onClick={(e) => {
              e.stopPropagation(); // prevent initiating drag
              onEdit(task);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Edit Task"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            data-testid="delete-task-button"
            onClick={(e) => {
              e.stopPropagation(); // prevent initiating drag
              onDelete(task.id);
            }}
            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
            title="Delete Task"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Middle Section: Title & Description */}
      <h3 className="font-semibold text-slate-100 text-sm mb-1.5 group-hover:text-indigo-400 transition-colors line-clamp-2">
        {task.title}
      </h3>
      
      {task.description && (
        <p className="text-xs text-slate-400 line-clamp-3 mb-4 leading-relaxed">
          {task.description}
        </p>
      )}

      {/* Bottom Section: Due Date & Metadata */}
      {task.dueDate && (
        <div className="flex items-center justify-between pt-3 border-t border-slate-800/60 mt-auto">
          <div className={`flex items-center gap-1.5 text-[11px] font-medium ${isOverdue ? 'text-rose-400' : 'text-slate-400'}`}>
            {isOverdue ? <AlertCircle className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
            <span>{getFormattedDate(task.dueDate)}</span>
            {isOverdue && <span className="text-[9px] font-bold uppercase tracking-wider bg-rose-500/10 px-1 py-0.5 rounded ml-1 border border-rose-500/20">Overdue</span>}
          </div>
        </div>
      )}
    </div>
  );
}

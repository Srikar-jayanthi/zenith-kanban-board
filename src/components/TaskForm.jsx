import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { X, Calendar, AlertCircle } from 'lucide-react';

/**
 * TaskForm modal component to create or edit a task.
 * Utilizes react-hook-form for lightweight, validated form handling.
 * 
 * Props:
 *  - isOpen: boolean - whether the modal is visible
 *  - onClose: Function - close handler
 *  - onSubmit: Function - submit handler (accepts form values)
 *  - taskToEdit: Object|null - the task being edited, or null if creating a new one
 */
export function TaskForm({ isOpen, onClose, onSubmit, taskToEdit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      priority: 'low',
      dueDate: '',
    }
  });

  // Sync form values with the editing task state
  useEffect(() => {
    if (taskToEdit) {
      reset({
        title: taskToEdit.title,
        description: taskToEdit.description || '',
        priority: taskToEdit.priority,
        dueDate: taskToEdit.dueDate || '',
      });
    } else {
      reset({
        title: '',
        description: '',
        priority: 'low',
        dueDate: '',
      });
    }
  }, [taskToEdit, reset, isOpen]);

  if (!isOpen) return null;

  const handleFormSubmit = (data) => {
    onSubmit(data);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="glass-modal max-w-lg w-full rounded-2xl shadow-2xl border border-slate-800/80 flex flex-col max-h-[90vh] overflow-hidden animate-fade-in">
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-slate-800 bg-slate-900/40">
          <h3 className="font-bold text-lg text-slate-100 font-sans tracking-wide">
            {taskToEdit ? 'Edit Task' : 'Create New Task'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit(handleFormSubmit)} className="flex-1 overflow-y-auto p-6 flex flex-col gap-5">
          {/* Title Input */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Title <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              id="title"
              data-testid="task-title-input"
              placeholder="e.g. Implement API endpoints"
              {...register('title', { required: 'Task title is required' })}
              className={`bg-slate-900/60 border rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 transition-all ${
                errors.title
                  ? 'border-rose-500/50 focus:ring-rose-500/10 focus:border-rose-500'
                  : 'border-slate-700/80 focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
            />
            {errors.title && (
              <span className="text-xs text-rose-400 flex items-center gap-1 mt-0.5">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.title.message}
              </span>
            )}
          </div>

          {/* Description Textarea */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Description
            </label>
            <textarea
              id="description"
              data-testid="task-description-input"
              placeholder="Describe the scope, goals, or requirements of this task..."
              rows={3}
              {...register('description')}
              className="bg-slate-900/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all resize-none"
            />
          </div>

          {/* Priority & Due Date (Two-column row) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Priority Select */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Priority
              </label>
              <select
                id="priority"
                data-testid="task-priority-select"
                {...register('priority')}
                className="bg-slate-900/60 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            {/* Due Date Picker */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Due Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  id="dueDate"
                  data-testid="task-duedate-input"
                  {...register('dueDate')}
                  className="w-full bg-slate-900/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Modal Footer (Form Actions) */}
          <div className="flex justify-end gap-3 mt-4 pt-5 border-t border-slate-800/80">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-slate-400 hover:text-white bg-transparent hover:bg-slate-800/50 border border-slate-700/50 rounded-xl transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              data-testid="task-submit-button"
              className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/10 hover:shadow-indigo-500/20 transition-all duration-200"
            >
              {taskToEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

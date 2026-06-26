import React from 'react';
import { useDroppable } from '@dnd-kit/core';

/**
 * Column component representing a status lane on the Kanban board.
 * Registers as a droppable target via dnd-kit.
 * 
 * Props:
 *  - id: string ('todo', 'in-progress', 'done')
 *  - title: string
 *  - tasks: Array - list of tasks in this column
 *  - testId: string - test identifier
 *  - children: ReactNode - task cards
 */
export function Column({ id, title, tasks, testId, children }) {
  const { isOver, setNodeRef } = useDroppable({
    id: id, // maps directly to the task status ('todo', 'in-progress', 'done')
  });

  // Dynamic header styles for visual variety
  const getHeaderColor = () => {
    switch (id) {
      case 'todo':
        return 'border-indigo-500/50 text-indigo-400';
      case 'in-progress':
        return 'border-amber-500/50 text-amber-400';
      case 'done':
        return 'border-emerald-500/50 text-emerald-400';
      default:
        return 'border-slate-500/50 text-slate-400';
    }
  };

  return (
    <div
      ref={setNodeRef}
      data-testid={testId}
      className={`glass-panel rounded-2xl w-80 sm:w-96 flex flex-col min-h-[500px] max-h-[750px] shadow-2xl border transition-all duration-300 ${
        isOver 
          ? 'border-indigo-500/30 bg-slate-900/80 ring-2 ring-indigo-500/20 scale-[1.01]' 
          : 'border-slate-800/80 bg-slate-950/40'
      }`}
    >
      {/* Column Header */}
      <div className={`flex justify-between items-center px-5 py-4 border-b border-slate-800 bg-slate-900/30 rounded-t-2xl`}>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${
            id === 'todo' ? 'bg-indigo-500' : id === 'in-progress' ? 'bg-amber-500' : 'bg-emerald-500'
          }`} />
          <h2 className="font-bold text-slate-200 tracking-wide text-base uppercase font-sans">
            {title}
          </h2>
        </div>
        
        {/* Dynamic Column Counter */}
        <span
          data-testid={`column-counter-${id}`}
          className="bg-slate-800 text-slate-300 text-xs font-bold px-2.5 py-1 rounded-full border border-slate-700/60 shadow-inner"
        >
          {tasks.length}
        </span>
      </div>

      {/* Task Container */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 scrollbar-thin">
        {tasks.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center border-2 border-dashed border-slate-800/60 rounded-xl p-8 text-center text-slate-500 select-none">
            <p className="text-xs">No tasks here</p>
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
}

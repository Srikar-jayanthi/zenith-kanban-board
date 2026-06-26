import React from 'react';

/**
 * KanbanBoard layout component to align columns horizontally.
 * 
 * Props:
 *  - children: ReactNode
 */
export function KanbanBoard({ children }) {
  return (
    <div className="flex gap-6 overflow-x-auto pb-6 pt-2 items-start justify-start select-none w-full scrollbar-thin">
      {children}
    </div>
  );
}

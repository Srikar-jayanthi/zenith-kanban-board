import React from 'react';
import { Search, Plus, Filter, RotateCcw } from 'lucide-react';

/**
 * ControlBar component containing search, filter, and action buttons.
 * 
 * Props:
 *  - searchQuery: string - current search term
 *  - setSearchQuery: Function - setter for search term
 *  - priorityFilter: string - current active priority filter ('all', 'low', 'medium', 'high')
 *  - setPriorityFilter: Function - setter for priority filter
 *  - onAddTaskClick: Function - click handler for the add task button
 */
export function ControlBar({
  searchQuery,
  setSearchQuery,
  priorityFilter,
  setPriorityFilter,
  onAddTaskClick
}) {
  const handleResetFilters = () => {
    setSearchQuery('');
    setPriorityFilter('all');
  };

  const isFiltered = searchQuery !== '' || priorityFilter !== 'all';

  return (
    <div className="glass-panel rounded-2xl p-6 mb-8 flex flex-col md:flex-row gap-4 justify-between items-center animate-fade-in shadow-xl">
      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-stretch sm:items-center">
        {/* Search Input */}
        <div className="relative flex-1 sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            data-testid="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks by title or description..."
            className="w-full bg-slate-900/60 border border-slate-700/80 rounded-xl pl-11 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
          />
        </div>

        {/* Priority Filter */}
        <div className="relative flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400 hidden sm:inline" />
          <select
            data-testid="priority-filter"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-slate-900/60 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all cursor-pointer min-w-[140px]"
          >
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Clear Filter Button */}
        {isFiltered && (
          <button
            onClick={handleResetFilters}
            className="flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-lg transition-all"
            title="Reset Search and Filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear
          </button>
        )}
      </div>

      {/* Action Button */}
      <button
        type="button"
        data-testid="add-task-button"
        onClick={onAddTaskClick}
        className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold rounded-xl shadow-lg shadow-indigo-600/20 hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
      >
        <Plus className="w-5 h-5" />
        Add Task
      </button>
    </div>
  );
}

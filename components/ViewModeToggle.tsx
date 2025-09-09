import React from 'react';
import type { ViewMode } from '../types';
import { User, Wrench } from 'lucide-react';

interface ViewModeToggleProps {
  viewMode: ViewMode;
  setViewMode: React.Dispatch<React.SetStateAction<ViewMode>>;
}

const ViewModeToggle: React.FC<ViewModeToggleProps> = ({ viewMode, setViewMode }) => {
  const isStudent = viewMode === 'student';

  return (
    <div className="flex items-center gap-2 p-1 bg-slate-950 border border-slate-700 rounded-full">
      <button 
        onClick={() => setViewMode('student')}
        className={`flex items-center gap-2 px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${isStudent ? 'bg-yellow-500 text-slate-900' : 'text-gray-300 hover:bg-slate-800'}`}
      >
        <User size={14} />
        Student View
      </button>
      <button 
        onClick={() => setViewMode('creator')}
        className={`flex items-center gap-2 px-4 py-1.5 text-xs font-bold rounded-full transition-colors ${!isStudent ? 'bg-yellow-500 text-slate-900' : 'text-gray-300 hover:bg-slate-800'}`}
      >
        <Wrench size={14} />
        Creator View
      </button>
    </div>
  );
};

export default ViewModeToggle;
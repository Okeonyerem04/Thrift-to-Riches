import React, { useState } from 'react';
import { sidebarLinks } from '../constants/courseData';
import type { CourseDay, CourseViewType, ViewMode } from '../types';
// FIX: Add LogOut and RotateCcw for the new buttons
import { ChevronDown, ChevronRight, X, Save, LogOut, RotateCcw } from 'lucide-react';

interface SidebarProps {
  courseData: CourseDay[];
  currentDayIndex: number;
  setCurrentDayIndex: React.Dispatch<React.SetStateAction<number>>;
  currentView: CourseViewType;
  setCurrentView: React.Dispatch<React.SetStateAction<CourseViewType>>;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  viewMode: ViewMode;
  onSave: () => void;
  // FIX: Add onUndo to the component's props
  onUndo: () => void;
  // FIX: Add onLogout to the component's props
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  courseData, 
  currentDayIndex, 
  setCurrentDayIndex, 
  currentView, 
  setCurrentView,
  isOpen,
  setIsOpen,
  viewMode,
  onSave,
  // FIX: Destructure onUndo and onLogout from props
  onUndo,
  onLogout,
}) => {
  const [isModulesOpen, setIsModulesOpen] = useState(false);

  const handleDayClick = (index: number) => {
    setCurrentDayIndex(index);
    setCurrentView('modules');
    setIsOpen(false);
  };
  
  const handleLinkClick = (name: string) => {
    if (name === 'Introduction') {
        setCurrentView('introduction');
    } else if (name === 'Course Outline') {
        setCurrentView('outline');
    }
    setIsOpen(false);
  };

  const handleModuleNavigation = (dayIndex: number, moduleId: string) => {
    setCurrentDayIndex(dayIndex);
    setCurrentView('modules');
    setIsOpen(false);
    
    setTimeout(() => {
        const element = document.getElementById(moduleId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }, 100);
  };
  
  const sidebarContent = (
      <>
        <div className="text-2xl font-bold text-yellow-400 mb-10 flex-shrink-0 flex items-center justify-between">
          <span>Thrifting for Riches</span>
           <button onClick={() => setIsOpen(false)} className="md:hidden text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto -mr-4 pr-4">
          <nav className="flex flex-col gap-8">
            <div>
              <h3 className="px-4 mb-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">Menu</h3>
              <ul className="space-y-1">
                {sidebarLinks.map((link) => {
                  if (link.name === 'Modules') {
                    return (
                      <li key={link.name}>
                        <button
                          onClick={() => setIsModulesOpen(!isModulesOpen)}
                          className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm text-left text-gray-300 hover:bg-slate-800 hover:text-white"
                        >
                          <div className="flex items-center gap-3">
                            <link.icon size={18} />
                            <span>{link.name}</span>
                          </div>
                          {isModulesOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                        </button>
                        {isModulesOpen && (
                          <ul className="pl-6 mt-2 space-y-2 border-l border-slate-700 ml-2">
                            {courseData.map((day, dayIndex) => (
                              <li key={day.day}>
                                <h4 className="px-2 py-1 text-xs font-semibold text-gray-400">
                                  {day.isBonus ? 'Bonus Section' : `Day ${day.day}`}
                                </h4>
                                <ul className="pl-2 space-y-1">
                                  {day.modules.map((module) => (
                                    <li key={module.id}>
                                      <button
                                        onClick={() => handleModuleNavigation(dayIndex, module.id)}
                                        className="w-full text-left text-xs text-gray-300 hover:text-yellow-400 px-2 py-1.5 rounded-md hover:bg-slate-800 transition-colors truncate"
                                        title={module.title}
                                      >
                                        {module.title}
                                      </button>
                                    </li>
                                  ))}
                                </ul>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }
                  const isActive = (link.name === 'Course Outline' && currentView === 'outline') || (link.name === 'Introduction' && currentView === 'introduction');
                  return (
                    <li key={link.name}>
                      <button
                        onClick={() => handleLinkClick(link.name)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm text-left ${
                          isActive
                          ? 'bg-yellow-500 text-slate-900 font-semibold'
                          : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <link.icon size={18} />
                        <span>{link.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3 className="px-4 mb-2 text-sm font-semibold text-gray-500 uppercase tracking-wider">Course Days</h3>
              <ul className="space-y-1">
                  {courseData.map((day, index) => {
                    const buttonText = day.isBonus
                      ? 'Bonus Section'
                      : `Day ${day.day}: ${day.title.split('(')[0]}`;

                    return (
                    <li key={day.day}>
                      <button
                        onClick={() => handleDayClick(index)}
                        className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm text-left ${
                          currentView === 'modules' && currentDayIndex === index
                          ? 'bg-slate-700 text-yellow-400 font-semibold'
                          : 'text-gray-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                          {buttonText}
                      </button>
                    </li>
                  )})}
              </ul>
            </div>
          </nav>
        </div>
        {/* FIX: Add Undo and Logout buttons, making Logout always visible */}
        <div className="mt-auto flex-shrink-0 pt-6 border-t border-slate-800 space-y-2">
            {viewMode === 'creator' && (
                <>
                    <button 
                      onClick={onSave}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-500 transition-colors"
                    >
                        <Save size={18} />
                        Save Course Data
                    </button>
                    <button 
                        onClick={onUndo}
                        className="w-full flex items-center justify-center gap-2 py-2 bg-slate-600 text-white font-semibold rounded-lg hover:bg-slate-500 transition-colors"
                    >
                        <RotateCcw size={18} />
                        Undo Changes
                    </button>
                </>
            )}
            <button 
                onClick={onLogout}
                className="w-full flex items-center justify-center gap-2 py-2 bg-red-600/20 text-red-400 font-semibold rounded-lg hover:bg-red-600/40 hover:text-red-300 transition-colors"
            >
                <LogOut size={18} />
                Log Out
            </button>
        </div>
      </>
  );

  return (
    <>
        {/* Desktop Sidebar */}
        <aside className="w-64 bg-slate-950 p-6 hidden md:flex flex-col border-r border-slate-800">
            {sidebarContent}
        </aside>

        {/* Mobile Sidebar */}
        <aside className={`md:hidden fixed top-0 left-0 h-full w-64 bg-slate-950 p-6 z-50 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} border-r border-slate-800 flex flex-col`}>
           {sidebarContent}
        </aside>
    </>
  );
};

export default Sidebar;

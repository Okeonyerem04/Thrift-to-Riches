import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ModuleCard from './ModuleCard';
import ProgressBar from './ProgressBar';
// FIX: Import 'Course' type and adjust other imports
import type { Course, CourseDay, Quiz, Assignment, Module, ViewMode, CourseViewType } from '../types';
import { Lightbulb, PartyPopper, Menu, X } from 'lucide-react';
import CourseOutlineView from './CourseOutlineView';
import ViewModeToggle from './ViewModeToggle';
import IntroScreen from './IntroScreen';

interface CourseScreenProps {
  // FIX: courseData prop is the entire Course object, not just CourseDay[]
  courseData: Course;
  setActiveQuiz: (quiz: Quiz, moduleId: string, editMode: boolean) => void;
  setActiveAssignment: (assignment: Assignment, moduleId: string, editMode: boolean) => void;
  setActiveLesson: React.Dispatch<React.SetStateAction<{module: Module, defaultTab: 'video' | 'notes'} | null>>;
  viewMode: ViewMode;
  setViewMode: React.Dispatch<React.SetStateAction<ViewMode>>;
  handleTaskComplete: (moduleId: string) => void;
  handleCourseChange: (path: string, value: any) => void;
  onSave: () => void;
  // FIX: Add missing onUndo prop to resolve error in App.tsx
  onUndo: () => void;
  // FIX: Add missing onLogout prop
  onLogout: () => void;
}

const CourseScreen: React.FC<CourseScreenProps> = ({ 
  courseData, 
  setActiveQuiz, 
  setActiveAssignment, 
  setActiveLesson,
  viewMode,
  setViewMode,
  handleTaskComplete,
  handleCourseChange,
  onSave,
  onUndo,
  // FIX: Destructure onLogout
  onLogout,
}) => {
  const [currentView, setCurrentView] = useState<CourseViewType>('introduction');
  const [currentDayIndex, setCurrentDayIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // FIX: Access .days property of courseData object
  const courseDay = courseData.days[currentDayIndex];
  const totalDays = courseData.days.length;
  const isLastDay = currentDayIndex === totalDays - 1;

  const nextDay = courseData.days[currentDayIndex + 1];
  const proceedButtonText = nextDay
    ? `Proceed to ${nextDay.isBonus ? 'Bonus Section' : `Day ${nextDay.day}`}`
    : '';
    
  const getProgressText = (day: CourseDay) => {
    if (day.progress === 100) return `Day ${day.day} Complete!`;
    if (day.progress > 0) return `${day.progress}% Complete`;
    return `0% Complete: Introduction to ${day.isBonus ? 'Bonus Topics' : day.title.split('(')[0]}`;
  }


  const renderModulesView = () => (
    <>
      <header className="text-center mb-8">
         <h1 className="text-3xl md:text-4xl font-extrabold text-yellow-400 uppercase">
          {courseDay.isBonus ? `BONUS: ${courseDay.title}` : `DAY ${courseDay.day}: ${courseDay.title}`}
        </h1>
      </header>
      
      <div className="flex justify-end mb-4">
        <ViewModeToggle viewMode={viewMode} setViewMode={setViewMode} />
      </div>

      <ProgressBar value={courseDay.progress} text={getProgressText(courseDay)} />

      <div className="space-y-8 mt-8">
        {courseDay.modules.map((module, index) => (
          <div key={module.id} id={module.id} className="scroll-mt-24">
            <ModuleCard
              module={module}
              dayNumber={courseDay.day}
              isLast={index === courseDay.modules.length - 1}
              nextModuleId={courseDay.modules[index + 1]?.id}
              isBonusDay={!!courseDay.isBonus}
              setActiveQuiz={setActiveQuiz}
              setActiveAssignment={setActiveAssignment}
              setActiveLesson={setActiveLesson}
              handleTaskComplete={handleTaskComplete}
              viewMode={viewMode}
              modulePath={`days.${currentDayIndex}.modules.${index}`}
              handleCourseChange={handleCourseChange}
            />
          </div>
        ))}
      </div>

      <div id="day-complete-banner" className="mt-12 bg-yellow-500 text-slate-900 p-6 rounded-xl text-center shadow-lg scroll-mt-24">
        <div className="flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-3">
            {isLastDay && courseDay.progress === 100 ? <PartyPopper size={40} /> : <Lightbulb size={40} className="text-slate-800" />}
            <div>
              <h2 className="text-2xl font-bold">{isLastDay && courseDay.progress === 100 ? "Congratulations! Course Complete!" : `Day ${courseDay.day} Complete!`}</h2>
              <p className="font-medium">{isLastDay && courseDay.progress === 100 ? "You are now a Certified Thrift Boss!" : "Don't forget to complete Quizzes and Assignments!"}</p>
            </div>
          </div>
          {!isLastDay && (
             <button 
              onClick={() => setCurrentDayIndex(currentDayIndex + 1)}
              className="mt-2 px-6 py-2 bg-slate-800 text-white font-semibold rounded-lg hover:bg-slate-700 transition-colors"
             >
              {proceedButtonText}
             </button>
          )}
        </div>
      </div>
    </>
  );

  const renderContent = () => {
    switch(currentView) {
        case 'introduction':
            return <IntroScreen 
                      // FIX: Pass introduction data to IntroScreen
                      introduction={courseData.introduction}
                      onStartCourse={() => { setCurrentView('outline'); }}
                      viewMode={viewMode}
                      handleCourseChange={handleCourseChange}
                   />;
        case 'outline':
            return <CourseOutlineView 
                      // FIX: Pass courseData.days to child components
                      courseData={courseData.days} 
                      setCurrentDayIndex={setCurrentDayIndex} 
                      setCurrentView={setCurrentView}
                      viewMode={viewMode}
                      handleCourseChange={handleCourseChange}
                    />;
        case 'modules':
            return renderModulesView();
        default:
            return <IntroScreen 
                      // FIX: Pass introduction data to IntroScreen
                      introduction={courseData.introduction}
                      onStartCourse={() => setCurrentView('outline')}
                      viewMode={viewMode}
                      handleCourseChange={handleCourseChange}
                    />;
    }
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar 
        // FIX: Pass courseData.days to child components
        courseData={courseData.days}
        currentDayIndex={currentDayIndex}
        setCurrentDayIndex={setCurrentDayIndex}
        currentView={currentView}
        setCurrentView={setCurrentView}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        viewMode={viewMode}
        onSave={onSave}
        // FIX: Pass onUndo to Sidebar
        onUndo={onUndo}
        // FIX: Pass onLogout to Sidebar
        onLogout={onLogout}
      />
      <main className="flex-1 p-6 md:p-10 relative">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="md:hidden absolute top-6 left-6 z-30 p-2 bg-slate-800 rounded-md"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>
        {isSidebarOpen && (
           <div 
             onClick={() => setIsSidebarOpen(false)}
             className="md:hidden fixed inset-0 bg-black/60 z-40" 
             aria-hidden="true"
           ></div>
        )}
        <div className="max-w-5xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default CourseScreen;

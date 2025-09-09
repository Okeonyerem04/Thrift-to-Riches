import React from 'react';
import type { Module, Action, Quiz, Assignment, ViewMode } from '../types';
import { MonitorPlay, ChevronRight, Download, ChevronDown, CheckCircle, BookOpen, Edit, PlusCircle, MinusCircle } from 'lucide-react';
import EditableField from './EditableField';

interface ModuleCardProps {
    module: Module;
    dayNumber: number;
    nextModuleId?: string;
    isLast: boolean;
    isBonusDay?: boolean;
    setActiveQuiz: (quiz: Quiz, moduleId: string, editMode: boolean) => void;
    setActiveAssignment: (assignment: Assignment, moduleId: string, editMode: boolean) => void;
    setActiveLesson: React.Dispatch<React.SetStateAction<{module: Module, defaultTab: 'video' | 'notes'} | null>>;
    handleTaskComplete: (moduleId: string) => void;
    viewMode: ViewMode;
    modulePath: string;
    handleCourseChange: (path: string, value: any) => void;
}

const getOptimizedUnsplashUrl = (url: string) => {
    if (url.includes('images.unsplash.com')) {
        const urlObj = new URL(url);
        urlObj.searchParams.set('w', '300');
        urlObj.searchParams.set('q', '80');
        urlObj.searchParams.set('fit', 'crop');
        return urlObj.toString();
    }
    return url;
};

const ModuleCard: React.FC<ModuleCardProps> = ({ module, dayNumber, nextModuleId, isLast, isBonusDay, setActiveQuiz, setActiveAssignment, setActiveLesson, viewMode, modulePath, handleCourseChange }) => {
  const isModule1Layout = !!module.video;

  const handleNextClick = () => {
    const targetId = isLast ? 'day-complete-banner' : nextModuleId;
    if (targetId) {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleActionClick = (action: Action) => {
    if (action.type === 'quiz' && module.quiz) {
      setActiveQuiz(module.quiz, module.id, viewMode === 'creator');
    } else if (action.type === 'assignment' && module.assignment) {
      setActiveAssignment(module.assignment, module.id, viewMode === 'creator');
    } else if (action.type === 'read_lesson' && module.detailedContent) {
        setActiveLesson({module, defaultTab: 'notes'});
    }
  };
  
  const handleWatchVideo = () => {
    setActiveLesson({module, defaultTab: 'video'});
  };
  
  const handleReadLesson = () => {
    setActiveLesson({module, defaultTab: 'notes'});
  }

  const nextButtonText = isLast 
    ? (isBonusDay ? 'Finish Course' : `Finish Day ${dayNumber}`) 
    : 'Next Module';

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl shadow-lg flex flex-col overflow-hidden">
        <div className="p-6">
            <div className="flex justify-between items-start mb-6 gap-4">
                <EditableField
                  tagName="h3"
                  value={module.title}
                  onChange={(val) => handleCourseChange(`${modulePath}.title`, val)}
                  viewMode={viewMode}
                  className="text-xl sm:text-2xl font-bold text-white flex-grow"
                  placeholder="Module Title"
                />
                {module.completed && viewMode === 'student' && <div className="flex items-center gap-2 text-sm font-semibold text-green-400 bg-green-500/10 px-3 py-1 rounded-full flex-shrink-0">
                    <CheckCircle size={16} />
                    <span>Completed</span>
                </div>}
                {viewMode === 'creator' && (module.quiz || module.assignment) && (
                  <button 
                    onClick={() => {
                      if (module.quiz) setActiveQuiz(module.quiz, module.id, true);
                      else if (module.assignment) setActiveAssignment(module.assignment, module.id, true);
                    }}
                    className="flex items-center gap-2 text-sm font-semibold text-yellow-400 bg-yellow-500/10 px-3 py-1 rounded-full flex-shrink-0 hover:bg-yellow-500/20"
                  >
                    <Edit size={16} />
                    <span>Edit Task</span>
                  </button>
                )}
            </div>
            
            {isModule1Layout ? (
                <Module1Layout module={module} onActionClick={handleActionClick} onWatchVideo={handleWatchVideo} onReadLesson={handleReadLesson} viewMode={viewMode} modulePath={modulePath} handleCourseChange={handleCourseChange} />
            ) : (
                <Module2Layout module={module} onActionClick={handleActionClick} onReadLesson={handleReadLesson} viewMode={viewMode} modulePath={modulePath} handleCourseChange={handleCourseChange} />
            )}
        </div>

        {/* Next Module Bar */}
        <div className="mt-auto bg-slate-900/50 border-t border-slate-700 px-6 py-3">
            <button 
            onClick={handleNextClick}
            className="flex items-center gap-2 ml-auto text-yellow-400 font-semibold hover:text-yellow-300 transition-colors text-sm px-3 py-1 rounded-md hover:bg-slate-800"
            >
            <span>{nextButtonText}</span>
            {isLast ? <CheckCircle size={20} /> : <ChevronDown size={20} />}
            </button>
        </div>
    </div>
  );
};

const PointList: React.FC<{points: string[], path: string, viewMode: ViewMode, handleCourseChange: (path: string, val: any) => void}> = ({ points, path, viewMode, handleCourseChange }) => (
  <ul className="space-y-2">
    {points.map((point, index) => (
      <li key={index} className="flex items-start gap-2">
        <ChevronRight size={18} className="text-yellow-400 mt-1 flex-shrink-0" />
        <EditableField 
          value={point}
          onChange={(val) => handleCourseChange(`${path}.${index}`, val)}
          viewMode={viewMode}
          className="flex-grow"
          placeholder="List item..."
        />
        {viewMode === 'creator' && (
          <button onClick={() => handleCourseChange(`${path}.DELETE_${index}`, null)} className="text-red-500 hover:text-red-400">
            <MinusCircle size={16} />
          </button>
        )}
      </li>
    ))}
     {viewMode === 'creator' && (
      <li>
        <button onClick={() => handleCourseChange(`${path}.ADD`, 'New point...')} className="flex items-center gap-2 text-sm text-green-400 hover:text-green-300">
          <PlusCircle size={16} /> Add Point
        </button>
      </li>
    )}
  </ul>
);

const Module1Layout: React.FC<{ module: Module, onActionClick: (action: Action) => void, onWatchVideo: () => void, onReadLesson: () => void, viewMode: ViewMode, modulePath: string, handleCourseChange: (path: string, val: any) => void }> = ({ module, onActionClick, onWatchVideo, onReadLesson, viewMode, modulePath, handleCourseChange }) => {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
      <div onClick={onWatchVideo} className="relative group cursor-pointer lg:col-span-1">
        <img loading="lazy" src="https://storage.googleapis.com/web-dev-assets/video-dark.png" alt="Video lesson" className="rounded-lg w-full aspect-video object-cover"/>
        <div className="absolute inset-0 bg-black/40 rounded-lg flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="flex items-center gap-2 bg-white/80 text-black px-4 py-2 rounded-md font-bold text-sm">
            <MonitorPlay size={20} />
            PLAY VIDEO
          </button>
        </div>
      </div>
      
      <div className="text-gray-300 lg:col-span-2">
         <EditableField 
            tagName="h4"
            value={module.content.description}
            onChange={(val) => handleCourseChange(`${modulePath}.content.description`, val)}
            viewMode={viewMode}
            className="font-bold text-lg text-white mb-2"
            placeholder="Module description"
          />
        <div className="grid md:grid-cols-2 gap-x-6 gap-y-2">
            <PointList points={module.content.points} path={`${modulePath}.content.points`} viewMode={viewMode} handleCourseChange={handleCourseChange} />
            <PointList points={module.content.successStories || []} path={`${modulePath}.content.successStories`} viewMode={viewMode} handleCourseChange={handleCourseChange} />
        </div>
      </div>

      <div className="md:col-span-2 lg:col-span-3 flex flex-wrap gap-4 mt-4">
        <button onClick={onWatchVideo} className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-md hover:bg-slate-600 transition-colors text-sm font-medium"> <MonitorPlay size={16} /> Watch Video Lesson</button>
        <button onClick={onReadLesson} className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-md hover:bg-slate-600 transition-colors text-sm font-medium"> <BookOpen size={16} /> Read Full Lesson</button>
        {module.actions.filter(a => a.type !== 'read_lesson').map((action) => (
          <button 
            key={action.label} 
            onClick={() => onActionClick(action)}
            disabled={module.completed && viewMode === 'student'}
            className="flex items-center gap-2 bg-slate-700 px-4 py-2 rounded-md hover:bg-slate-600 transition-colors text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <action.icon size={16} />
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
};


const Module2Layout: React.FC<{ module: Module, onActionClick: (action: Action) => void, onReadLesson: () => void, viewMode: ViewMode, modulePath: string, handleCourseChange: (path: string, val: any) => void }> = ({ module, onActionClick, onReadLesson, viewMode, modulePath, handleCourseChange }) => {
    const hasImages = module.images && module.images.length > 0;
    const regularActions = module.actions.filter(a => a.type !== 'read_lesson');
    const readLessonAction = module.actions.find(a => a.type === 'read_lesson');

    return (
        <div className={`grid ${hasImages ? 'md:grid-cols-2' : 'md:grid-cols-1'} gap-8 items-start`}>
            <div className="flex flex-col justify-between h-full">
                <div>
                   <EditableField
                      tagName="h4"
                      value={module.content.description}
                      onChange={(val) => handleCourseChange(`${modulePath}.content.description`, val)}
                      viewMode={viewMode}
                      className="font-bold text-lg text-white mb-4"
                      placeholder="Module description"
                    />
                     <div className="text-gray-300">
                      <PointList points={module.content.points} path={`${modulePath}.content.points`} viewMode={viewMode} handleCourseChange={handleCourseChange} />
                     </div>
                </div>
                <div className="flex flex-wrap gap-4 mt-6">
                    {readLessonAction && (
                         <button onClick={onReadLesson} className="flex-1 text-center p-3 rounded-lg font-bold transition-transform transform hover:scale-105 min-w-[200px] bg-slate-700 text-white">
                            <div className="flex items-center justify-center gap-2">
                                <readLessonAction.icon size={20} />
                                <div>
                                    <p>{readLessonAction.label}</p>
                                    <p className="text-xs font-normal opacity-80">Dive into the details</p>
                                </div>
                            </div>
                        </button>
                    )}
                    {regularActions.map((action) => (
                        <button 
                            key={action.label}
                            onClick={() => onActionClick(action)}
                            disabled={module.completed && viewMode === 'student'}
                            className={`flex-1 text-center p-3 rounded-lg font-bold transition-transform transform hover:scale-105 min-w-[200px] disabled:opacity-50 disabled:cursor-not-allowed ${action.type === 'quiz' ? 'bg-yellow-500 text-slate-900' : 'bg-slate-700 text-white'}`}
                        >
                            <div className="flex items-center justify-center gap-2">
                                <action.icon size={20} />
                                <div>
                                    <p>{action.label}</p>
                                    <p className="text-xs font-normal opacity-80">{action.type === 'quiz' ? 'Test Your Knowledge' : 'Complete The Task'}</p>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {hasImages && (
              <div className="grid grid-cols-2 gap-4">
                  {module.images?.map((src, index) => (
                      <div key={index} className="relative group text-center">
                          <img loading="lazy" src={getOptimizedUnsplashUrl(src)} alt={`Customer segment ${index + 1}`} className="rounded-lg w-full h-full object-cover"/>
                          <div className="absolute inset-0 bg-black/60 rounded-lg flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <button className="flex items-center gap-2 bg-slate-700 text-white px-3 py-1.5 rounded-md font-semibold text-xs">
                                  <Download size={14} />
                                  Download
                              </button>
                          </div>
                      </div>
                  ))}
              </div>
            )}
        </div>
    );
};

export default ModuleCard;
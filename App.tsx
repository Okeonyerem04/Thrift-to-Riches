import React, { useState, useEffect } from 'react';
import HomeScreen from './components/HomeScreen';
import CourseScreen from './components/CourseScreen';
import { courseData as initialCourseData } from './constants/courseData';
import type { Quiz, Assignment, Module, ViewMode, Course } from './types';
import QuizView from './components/QuizView';
import AssignmentView from './components/AssignmentView';
import LessonView from './components/LessonView';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [courseData, setCourseData] = useState<Course>(initialCourseData);
  const [lastSavedCourseData, setLastSavedCourseData] = useState<Course>(initialCourseData);
  
  const [activeQuiz, setActiveQuiz] = useState<{quiz: Quiz, editMode: boolean} | null>(null);
  const [activeAssignment, setActiveAssignment] = useState<{assignment: Assignment, editMode: boolean} | null>(null);
  const [activeLesson, setActiveLesson] = useState<{module: Module, defaultTab: 'video' | 'notes'} | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('student');

  useEffect(() => {
    // Check for "Remember Me"
    const loggedIn = localStorage.getItem('isAuthenticated');
    if (loggedIn === 'true') {
      setIsAuthenticated(true);
    }
  }, []);


  const handleTaskComplete = (moduleId: string) => {
    // Prevent completion in creator mode
    if (viewMode === 'creator') return;

    const newCourseData = JSON.parse(JSON.stringify(courseData));
    for (const day of newCourseData.days) {
        const moduleIndex = day.modules.findIndex((m: Module) => m.id === moduleId);
        if (moduleIndex !== -1) {
            // Only mark as complete if it's not already
            if (!day.modules[moduleIndex].completed) {
                day.modules[moduleIndex].completed = true;
                
                const completedModules = day.modules.filter((m: Module) => m.completed).length;
                const totalModules = day.modules.length;
                day.progress = Math.round((completedModules / totalModules) * 100);
            }
            break; 
        }
    }
    setCourseData(newCourseData);
  };

  const handleCourseChange = (path: string, value: any) => {
    setCourseData(prevData => {
        const newData = JSON.parse(JSON.stringify(prevData)); // Deep copy
        let current: any = newData;
        const keys = path.split('.');
        
        for (let i = 0; i < keys.length - 1; i++) {
            const key = keys[i];
            const nextKeyIsNumber = !isNaN(parseInt(keys[i+1]));
            if (current[key] === undefined && nextKeyIsNumber) {
              current[key] = [];
            } else if (current[key] === undefined) {
              current[key] = {};
            }
            current = current[key];
        }
        
        const lastKey = keys[keys.length - 1];
        if (Array.isArray(current) && lastKey === 'ADD') {
          current.push(value);
        } else if (Array.isArray(current) && lastKey.startsWith('DELETE_')) {
          const index = parseInt(lastKey.split('_')[1]);
          current.splice(index, 1);
        } else {
          current[lastKey] = value;
        }

        return newData;
    });
  };

  const saveCourseData = () => {
    // In a real app, this would be an API call to a backend.
    setLastSavedCourseData(courseData);
    console.log("Saving course data:", JSON.stringify(courseData, null, 2));
    alert("Course data saved! (Check the console for the JSON output)");
  };

  const handleUndoChanges = () => {
    setCourseData(lastSavedCourseData);
    alert("Changes have been reverted to the last saved state.");
  };


  const handleLogin = () => {
    localStorage.setItem('isAuthenticated', 'true');
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    setIsAuthenticated(false);
  };

  const findModulePath = (moduleId: string) => {
    for (let i = 0; i < courseData.days.length; i++) {
        const day = courseData.days[i];
        const moduleIndex = day.modules.findIndex(m => m.id === moduleId);
        if (moduleIndex !== -1) {
            return `days.${i}.modules.${moduleIndex}`;
        }
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-white">
      {!isAuthenticated ? (
        <HomeScreen onLogin={handleLogin} />
      ) : (
        <CourseScreen
          courseData={courseData}
          setActiveQuiz={(quiz, moduleId, editMode) => setActiveQuiz({ quiz: { ...quiz, moduleId }, editMode })}
          setActiveAssignment={(assignment, moduleId, editMode) => setActiveAssignment({ assignment: { ...assignment, moduleId }, editMode })}
          setActiveLesson={setActiveLesson}
          viewMode={viewMode}
          setViewMode={setViewMode}
          handleTaskComplete={handleTaskComplete}
          handleCourseChange={handleCourseChange}
          onSave={saveCourseData}
          onUndo={handleUndoChanges}
          onLogout={handleLogout}
        />
      )}

      {activeQuiz && (
        <QuizView 
          quiz={activeQuiz.quiz} 
          onClose={() => setActiveQuiz(null)} 
          onComplete={() => {
            if (activeQuiz.quiz.moduleId) {
              handleTaskComplete(activeQuiz.quiz.moduleId);
            }
            setActiveQuiz(null);
          }}
          editMode={activeQuiz.editMode}
          onSaveChanges={(newQuiz) => {
            const path = findModulePath(newQuiz.moduleId!);
            if (path) handleCourseChange(`${path}.quiz`, newQuiz);
            setActiveQuiz(null);
          }}
        />
      )}
      {activeAssignment && (
        <AssignmentView 
          assignment={activeAssignment.assignment} 
          onClose={() => setActiveAssignment(null)}
          onComplete={() => {
            if (activeAssignment.assignment.moduleId) {
              handleTaskComplete(activeAssignment.assignment.moduleId);
            }
            setActiveAssignment(null);
          }}
          editMode={activeAssignment.editMode}
          onSaveChanges={(newAssignment) => {
            const path = findModulePath(newAssignment.moduleId!);
            if(path) handleCourseChange(`${path}.assignment`, newAssignment);
            setActiveAssignment(null);
          }}
        />
      )}
      {activeLesson && (
        <LessonView 
          module={activeLesson.module} 
          onClose={() => setActiveLesson(null)} 
          viewMode={viewMode}
          defaultTab={activeLesson.defaultTab}
          onSaveChanges={(updatedModule) => {
             const path = findModulePath(updatedModule.id);
             if(path) handleCourseChange(path, updatedModule);
             setActiveLesson(null);
          }}
        />
      )}
    </div>
  );
};

export default App;
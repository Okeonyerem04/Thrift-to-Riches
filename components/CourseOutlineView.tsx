import React, { useState } from 'react';
import type { CourseDay, ViewMode } from '../types';
import { ChevronDown, ChevronRight, BookOpen, Send } from 'lucide-react';
import EditableField from './EditableField';

interface CourseOutlineViewProps {
    courseData: CourseDay[];
    setCurrentDayIndex: React.Dispatch<React.SetStateAction<number>>;
    setCurrentView: React.Dispatch<React.SetStateAction<'modules' | 'outline'>>;
    viewMode: ViewMode;
    handleCourseChange: (path: string, value: any) => void;
}

const CourseOutlineView: React.FC<CourseOutlineViewProps> = ({ courseData, setCurrentDayIndex, setCurrentView, viewMode, handleCourseChange }) => {
    const [openDayIndex, setOpenDayIndex] = useState<number | null>(0);

    const toggleDay = (index: number) => {
        setOpenDayIndex(openDayIndex === index ? null : index);
    };

    const handleGoToModule = (dayIndex: number, moduleId: string) => {
        setCurrentDayIndex(dayIndex);
        setCurrentView('modules');
        
        setTimeout(() => {
            const element = document.getElementById(moduleId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 100);
    };

    return (
        <div>
            <header className="text-center mb-8">
                <EditableField
                    tagName="h1"
                    value="Course Outline"
                    onChange={() => {}} // Not editable
                    viewMode="student" // Always student view for main title
                    className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-yellow-400 uppercase"
                />
                <EditableField
                    tagName="p"
                    value="A complete overview of your 5-day journey to becoming a Thrift Boss."
                    onChange={() => {}} // Not editable
                    viewMode="student"
                    className="text-gray-400 mt-2"
                />
            </header>

            <div className="space-y-4">
                {courseData.map((day, dayIndex) => (
                    <div key={day.day} className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
                        <button
                            onClick={() => toggleDay(dayIndex)}
                            className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-800 transition-colors"
                        >
                            <div className="flex items-center gap-4 flex-grow">
                                <BookOpen className="text-yellow-400 flex-shrink-0" size={24} />
                                <div className="flex-grow">
                                    <EditableField
                                        tagName="h2"
                                        value={day.isBonus ? `BONUS: ${day.title}` : `Day ${day.day}: ${day.title}`}
                                        onChange={(val) => handleCourseChange(`days.${dayIndex}.title`, val.replace(/^(BONUS: |Day \d+: )/, ''))}
                                        viewMode={viewMode}
                                        className="text-xl font-bold text-white"
                                        placeholder="Day Title"
                                    />
                                    <EditableField
                                        tagName="p"
                                        value={day.subtitle}
                                        onChange={(val) => handleCourseChange(`days.${dayIndex}.subtitle`, val)}
                                        viewMode={viewMode}
                                        className="text-sm text-gray-400"
                                        placeholder="Day Subtitle"
                                    />
                                </div>
                            </div>
                            {openDayIndex === dayIndex ? <ChevronDown className="text-yellow-400" /> : <ChevronRight className="text-yellow-400" />}
                        </button>
                        
                        {openDayIndex === dayIndex && (
                            <div className="p-6 pt-0 space-y-3">
                                {day.modules.map((module, moduleIndex) => (
                                    <div key={module.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-slate-900/50 rounded-lg gap-2">
                                        <div className="flex-grow">
                                            <EditableField
                                                value={module.title}
                                                onChange={(val) => handleCourseChange(`days.${dayIndex}.modules.${moduleIndex}.title`, val)}
                                                viewMode={viewMode}
                                                className="font-semibold text-white"
                                                placeholder="Module Title"
                                            />
                                             <EditableField
                                                value={module.content.description}
                                                onChange={(val) => handleCourseChange(`days.${dayIndex}.modules.${moduleIndex}.content.description`, val)}
                                                viewMode={viewMode}
                                                className="text-sm text-gray-400 line-clamp-1"
                                                placeholder="Module Description"
                                            />
                                        </div>
                                        <button 
                                            onClick={() => handleGoToModule(dayIndex, module.id)}
                                            className="flex items-center gap-2 text-sm text-yellow-400 hover:text-yellow-300 font-semibold flex-shrink-0"
                                        >
                                            Go to Module <Send size={16} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CourseOutlineView;
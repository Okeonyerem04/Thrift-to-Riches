import React from 'react';
import { MonitorPlay } from 'lucide-react';
// FIX: Add Introduction to type imports
import type { ViewMode, Introduction } from '../types';
import EditableField from './EditableField';

interface IntroScreenProps {
  // FIX: Add introduction prop to receive course introduction data
  introduction: Introduction;
  onStartCourse: () => void;
  viewMode: ViewMode;
  handleCourseChange: (path: string, value: any) => void;
}

// FIX: Destructure introduction prop (aliased to introData) and use handleCourseChange for edits
const IntroScreen: React.FC<IntroScreenProps> = ({ introduction: introData, onStartCourse, viewMode, handleCourseChange }) => {

  return (
    <div 
      className="min-h-full flex items-center justify-center p-4 bg-cover bg-center bg-fixed"
      style={{backgroundImage: "url('https://images.unsplash.com/photo-1620932938259-2043695426e9?q=80&w=1920&auto-format&fit=crop')"}}
    >
      <div className="absolute inset-0 bg-black bg-opacity-70"></div>
      <div className="relative z-10 max-w-4xl w-full bg-slate-900 bg-opacity-80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-yellow-500/30">
        
        <div className="grid md:grid-cols-5 gap-8 items-center">
            <div className="md:col-span-2">
                 <div className="relative group cursor-pointer lg:col-span-1">
                    <div className="w-full aspect-square bg-slate-800 rounded-lg flex items-center justify-center">
                       <p className="text-slate-500">Video coming soon</p>
                    </div>
                    <div className="absolute inset-0 bg-black/40 rounded-lg flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="flex items-center gap-2 bg-white/80 text-black px-4 py-2 rounded-md font-bold text-sm">
                        <MonitorPlay size={20} />
                        PLAY INTRO
                      </button>
                    </div>
                  </div>
            </div>
            <div className="md:col-span-3">
                <EditableField
                    tagName="h1"
                    value={introData.title}
                    onChange={(val) => handleCourseChange('introduction.title', val)}
                    viewMode={viewMode}
                    className="text-2xl sm:text-3xl font-extrabold text-yellow-400"
                />
                <EditableField
                    tagName="p"
                    value={introData.p1}
                    onChange={(val) => handleCourseChange('introduction.p1', val)}
                    viewMode={viewMode}
                    className="mt-4 text-gray-300"
                />
            </div>
        </div>

        <div className="mt-8 text-gray-200 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
              <EditableField
                  tagName="h3"
                  value={introData.whyTitle}
                  onChange={(val) => handleCourseChange('introduction.whyTitle', val)}
                  viewMode={viewMode}
                  className="font-semibold text-lg text-yellow-400"
              />
              <ul className="list-disc list-inside mt-2 space-y-2 text-sm">
                {introData.points.map((point, index) => (
                    <li key={index}>
                      <EditableField 
                        tagName="span" 
                        value={point} 
                        onChange={(val) => handleCourseChange(`introduction.points.${index}`, val)}
                        viewMode={viewMode}
                      />
                    </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                <EditableField
                  tagName="h3"
                  value={introData.storyTitle}
                  onChange={(val) => handleCourseChange('introduction.storyTitle', val)}
                  viewMode={viewMode}
                  className="font-semibold text-lg text-yellow-400"
                />
                <EditableField
                  tagName="p"
                  value={introData.storyP1}
                  onChange={(val) => handleCourseChange('introduction.storyP1', val)}
                  viewMode={viewMode}
                  className="mt-2 text-sm"
                />
            </div>
          </div>
        </div>

        <div className="text-center mt-10">
          <button 
            onClick={onStartCourse}
            className="px-12 py-4 bg-yellow-500 text-slate-900 font-bold text-lg rounded-lg shadow-lg hover:bg-yellow-400 transition-transform transform hover:scale-105"
          >
            Start Course
          </button>
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
import React, { useState, useEffect, useRef } from 'react';
import type { Module, ViewMode } from '../types';
import { X, Video, FileText, Upload, Link, Mic, Bot, RefreshCcw, Settings2, Save, StopCircle, CloudUpload } from 'lucide-react';

interface LessonViewProps {
  module: Module;
  onClose: () => void;
  viewMode: ViewMode;
  defaultTab: 'video' | 'notes';
  onSaveChanges: (module: Module) => void;
}

const LessonView: React.FC<LessonViewProps> = ({ module, onClose, viewMode, defaultTab, onSaveChanges }) => {
  const [activeTab, setActiveTab] = useState(defaultTab);
  
  // State for Creator Tools - local to this component
  const [localModule, setLocalModule] = useState<Module>(module);
  const [isChanged, setIsChanged] = useState(false);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
        videoRef.current.load();
    }
  }, [localModule.video?.url, localModule.video?.subtitlesUrl]);

  const handleValueChange = (field: keyof Module | `video.${'url' | 'subtitlesUrl'}`, value: any) => {
    setLocalModule(prev => {
      const newModule = JSON.parse(JSON.stringify(prev));
       if (field.startsWith('video.')) {
            const key = field.split('.')[1] as 'url' | 'subtitlesUrl';
            if (!newModule.video) newModule.video = { url: '' };
            newModule.video[key] = value;
        } else {
            (newModule as any)[field] = value;
        }
      return newModule;
    });
    setIsChanged(true);
  };
  
  const handleSubtitleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            handleValueChange('video.subtitlesUrl', e.target?.result as string);
        };
        reader.readAsDataURL(file);
    }
  };

  const handleRecord = async () => {
    if (isRecording) {
        mediaRecorderRef.current?.stop();
        setIsRecording(false);
        setIsProcessing(true);
    } else {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 }, audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
            const chunks: Blob[] = [];
            mediaRecorderRef.current.ondataavailable = (e) => chunks.push(e.data);
            mediaRecorderRef.current.onstop = () => {
                const blob = new Blob(chunks, { type: 'video/webm' });
                // Placeholder for compression
                console.log(`Recorded video size: ${(blob.size / 1024 / 1024).toFixed(2)} MB`);
                const videoUrl = URL.createObjectURL(blob);
                handleValueChange('video.url', videoUrl);
                setIsProcessing(false);
                stream.getTracks().forEach(track => track.stop());
            };
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            console.error("Error accessing media devices.", err);
            alert("Could not access camera/microphone. Please check permissions.");
        }
    }
  };

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
     const file = event.target.files?.[0];
     if (file) {
        setIsProcessing(true);
         // Placeholder for compression
        console.log(`Uploaded video size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
        const videoUrl = URL.createObjectURL(file);
        handleValueChange('video.url', videoUrl);
        setIsProcessing(false);
     }
  };


  const TabButton = ({ tabName, label, icon: Icon }: { tabName: 'video' | 'notes', label: string, icon: React.ElementType }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`flex items-center gap-2 px-4 py-2.5 rounded-t-lg font-semibold transition-colors ${
        activeTab === tabName
          ? 'bg-slate-800 text-yellow-400'
          : 'bg-slate-950 text-gray-400 hover:bg-slate-900 hover:text-white'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="relative bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] h-full flex flex-col">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white z-20">
          <X size={24} />
        </button>
        
        <header className="flex items-center justify-between p-6 border-b border-slate-700">
            <h2 className="text-2xl font-bold text-yellow-400">{module.title}</h2>
        </header>
        
        <div className="flex px-6 pt-4 bg-slate-900 border-b border-slate-800">
            {module.video && <TabButton tabName="video" label="Video Player" icon={Video} />}
            {module.detailedContent && <TabButton tabName="notes" label="Lecture Notes" icon={FileText} />}
        </div>

        <main className="flex-grow overflow-y-auto">
          {activeTab === 'video' && (
            <div className="p-2 md:p-4">
                <video ref={videoRef} key={localModule.video?.url} controls className="w-full rounded-lg bg-black" crossOrigin="anonymous">
                    <source src={localModule.video?.url} type="video/mp4" />
                     <source src={localModule.video?.url} type="video/webm" />
                    {localModule.video?.subtitlesUrl && <track label="English" kind="subtitles" srcLang="en" src={localModule.video.subtitlesUrl} default />}
                    Your browser does not support the video tag.
                </video>

                {viewMode === 'creator' && (
                    <div className="mt-4 p-4 bg-slate-950 rounded-lg border border-slate-700">
                        <h3 className="text-lg font-bold text-yellow-500 flex items-center gap-2 mb-4"><Settings2 size={20}/> Creator Tools</h3>
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row items-center gap-2">
                                <Link className="text-slate-400"/>
                                <input type="text" value={localModule.video?.url || ''} onChange={(e) => handleValueChange('video.url', e.target.value)} placeholder="Paste video URL" className="flex-grow bg-slate-800 border border-slate-600 rounded-md p-2 text-sm focus:ring-yellow-500 focus:border-yellow-500 w-full"/>
                                <label className="text-sm font-semibold text-slate-400">OR</label>
                                <label className="flex-shrink-0 text-sm flex items-center justify-center gap-2 px-3 py-2 bg-slate-700 rounded-md hover:bg-slate-600 font-semibold cursor-pointer">
                                  <CloudUpload size={16} /> Upload Video
                                  <input type="file" accept="video/*" className="hidden" onChange={handleVideoUpload} />
                                </label>
                            </div>
                             <div className="flex items-center gap-2">
                                <Upload className="text-slate-400"/>
                                <label className="text-sm text-slate-300">Upload Subtitles (.vtt):</label>
                                <input type="file" accept=".vtt" onChange={handleSubtitleUpload} className="text-sm text-slate-400 file:mr-4 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-yellow-500 file:text-slate-900 hover:file:bg-yellow-400"/>
                            </div>
                            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800">
                                <button onClick={handleRecord} disabled={isProcessing} className={`flex-1 text-sm flex items-center justify-center gap-2 px-3 py-2 rounded-md font-semibold min-w-[150px] transition-colors ${isRecording ? 'bg-red-600 hover:bg-red-500' : 'bg-blue-600 hover:bg-blue-500'} disabled:opacity-50`}>
                                    {isRecording ? <><StopCircle size={16} /> Stop Recording</> : <><Mic size={16} /> Record Video</>}
                                </button>
                                 <button disabled className="flex-1 text-sm flex items-center justify-center gap-2 px-3 py-2 bg-purple-600 rounded-md font-semibold min-w-[150px] opacity-50 cursor-not-allowed" title="Coming soon">
                                    <Bot size={16} /> Auto-Generate Subtitles
                                </button>
                                <button onClick={() => onSaveChanges(localModule)} disabled={!isChanged} className="flex-1 text-sm flex items-center justify-center gap-2 px-3 py-2 bg-green-600 rounded-md hover:bg-green-500 font-semibold min-w-[150px] disabled:opacity-50 disabled:cursor-not-allowed">
                                    <Save size={16} /> Save Changes
                                </button>
                            </div>
                             {isProcessing && <p className="text-center text-yellow-400 text-sm mt-2">Processing video...</p>}
                        </div>
                    </div>
                )}
            </div>
          )}

          {activeTab === 'notes' && (
            <div className="p-6 md:p-8 h-full">
              {viewMode === 'creator' ? (
                  <textarea
                    value={localModule.detailedContent || ''}
                    onChange={(e) => handleValueChange('detailedContent', e.target.value)}
                    className="w-full h-full bg-slate-800 border border-slate-600 rounded-lg p-4 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition resize-none"
                    placeholder="Enter full lecture notes here. Use markdown for **bold** text."
                  />
              ) : (
                <div className="prose prose-invert prose-lg max-w-none prose-h2:text-yellow-400 prose-strong:text-yellow-300">
                  <div dangerouslySetInnerHTML={{ __html: localModule.detailedContent?.replace(/\n/g, '<br />').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') || '' }} />
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default LessonView;
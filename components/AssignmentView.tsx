import React, { useState } from 'react';
import type { Assignment } from '../types';
import { X, BookCheck, Save } from 'lucide-react';
import EditableField from './EditableField';

interface AssignmentViewProps {
  assignment: Assignment;
  onClose: () => void;
  onComplete: () => void;
  editMode: boolean;
  onSaveChanges: (assignment: Assignment) => void;
}

const AssignmentView: React.FC<AssignmentViewProps> = ({ assignment, onClose, onComplete, editMode, onSaveChanges }) => {
  const [editableAssignment, setEditableAssignment] = useState<Assignment>(assignment);
  
  const handleSubmit = () => {
    // In a real app, this would submit the data
    onComplete();
  };

  const handleAssignmentChange = (field: keyof Assignment, value: string) => {
    setEditableAssignment(prev => ({...prev, [field]: value}));
  };
  
  if (editMode) {
      return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="relative bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 max-h-[90vh] flex flex-col">
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X size={24} /></button>
            <div className="text-center mb-6">
                <EditableField value={editableAssignment.title} onChange={(val) => handleAssignmentChange('title', val)} viewMode="creator" tagName="h2" className="text-2xl font-bold text-yellow-400" placeholder="Assignment Title" />
            </div>
            <div className="overflow-y-auto pr-2 flex-grow">
                <h3 className="font-semibold text-lg text-white mb-2">Instructions:</h3>
                <EditableField value={editableAssignment.instructions} onChange={(val) => handleAssignmentChange('instructions', val)} viewMode="creator" tagName="textarea" className="w-full h-32" placeholder="Assignment instructions..." />
                <h3 className="font-semibold text-lg text-white mt-4 mb-2">Example:</h3>
                <EditableField value={editableAssignment.example || ''} onChange={(val) => handleAssignmentChange('example', val)} viewMode="creator" tagName="textarea" className="w-full h-24" placeholder="Example for students..." />
            </div>
            <div className="mt-6 flex justify-end gap-4 border-t border-slate-700 pt-4">
                <button onClick={() => onSaveChanges(editableAssignment)} className="px-6 py-2 bg-yellow-500 text-slate-900 font-bold rounded-md hover:bg-yellow-400 flex items-center gap-2"><Save size={18}/> Save Changes</button>
            </div>
          </div>
        </div>
      );
  }

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="relative bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl w-full max-w-2xl p-6 md:p-8 max-h-[90vh] flex flex-col">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
          <X size={24} />
        </button>
        
        <div className="text-center mb-6">
            <BookCheck size={40} className="mx-auto text-yellow-400 mb-2" />
            <h2 className="text-2xl font-bold text-yellow-400">{assignment.title}</h2>
        </div>

        <div className="overflow-y-auto pr-2 flex-grow">
            <div className="space-y-4 text-gray-300">
                <h3 className="font-semibold text-lg text-white">Instructions:</h3>
                <p className="whitespace-pre-wrap">{assignment.instructions}</p>
                
                {assignment.example && (
                    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
                        <h4 className="font-semibold text-yellow-500">Example:</h4>
                        <p className="mt-2 text-sm italic">{assignment.example}</p>
                    </div>
                )}
            </div>

            <div className="mt-6">
                <h3 className="font-semibold text-lg text-white mb-2">Your Answer:</h3>
                <textarea 
                    className="w-full h-40 p-3 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition"
                    placeholder="Type your assignment response here..."
                ></textarea>
            </div>
        </div>

        <div className="mt-6 flex justify-end gap-4 border-t border-slate-700 pt-4">
            <button onClick={onClose} className="px-6 py-2 bg-slate-700 rounded-md hover:bg-slate-600 font-semibold">
                Close
            </button>
            <button onClick={handleSubmit} className="px-6 py-2 bg-yellow-500 text-slate-900 font-bold rounded-md hover:bg-yellow-400">
                Submit Assignment
            </button>
        </div>
      </div>
    </div>
  );
};

export default AssignmentView;
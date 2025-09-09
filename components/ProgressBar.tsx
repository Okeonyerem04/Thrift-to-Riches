import React from 'react';

interface ProgressBarProps {
  value: number;
  text: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, text }) => {
  return (
    <div className="w-full">
      <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-yellow-500 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
      <p className="text-center text-sm text-gray-400 mt-2">{text}</p>
    </div>
  );
};

export default ProgressBar;

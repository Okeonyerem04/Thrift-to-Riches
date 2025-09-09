import React from 'react';
import type { ViewMode, EditableFieldProps } from '../types';

const EditableField: React.FC<EditableFieldProps> = ({
  value,
  onChange,
  viewMode,
  tagName = 'p',
  className = '',
  placeholder = 'Enter text...',
}) => {
  if (viewMode === 'student') {
    const Tag = tagName as keyof JSX.IntrinsicElements;
    // Don't render empty tags in student view unless it's a structural tag like h1-h6
    if (!value && !['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tagName)) {
        return null;
    }
    return <Tag className={className}>{value}</Tag>;
  }

  // Creator View
  const commonProps = {
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),
    placeholder,
    className: `bg-slate-800/50 border border-slate-700 rounded-md p-1 w-full focus:ring-1 focus:ring-yellow-500 focus:border-yellow-500 transition ${className}`,
  };

  if (tagName === 'textarea' || value.length > 80) {
    return <textarea {...commonProps} rows={3} />;
  }

  return <input type="text" {...commonProps} />;
};

export default EditableField;
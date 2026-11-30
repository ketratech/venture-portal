import React from 'react';
import { Upload } from 'lucide-react';

export default function FileDropZone({ isDragOver, onDragOver, onDragLeave, onDrop }) {
  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      className={`border-2 border-dashed rounded-lg p-4 text-center transition-all duration-200 ${
        isDragOver
          ? 'border-primary-400 bg-primary-50'
          : 'border-surface-200 bg-surface-50 hover:border-surface-300'
      }`}
    >
      <Upload className={`w-5 h-5 mx-auto mb-1 ${isDragOver ? 'text-primary-500' : 'text-surface-300'}`} />
      <p className={`text-xs ${isDragOver ? 'text-primary-600 font-medium' : 'text-surface-400'}`}>
        {isDragOver ? 'Drop file here' : 'Drag files from Drive panel'}
      </p>
    </div>
  );
}

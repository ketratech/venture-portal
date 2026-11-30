import React from 'react';
import { FileText, Image, File, GripVertical } from 'lucide-react';

export default function FileItem({ file }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('application/json', JSON.stringify(file));
    e.dataTransfer.effectAllowed = 'copy';
  };

  const getIcon = () => {
    if (file.mimeType?.startsWith('image/')) return <Image className="w-5 h-5 text-emerald-500" />;
    if (file.mimeType === 'application/pdf') return <FileText className="w-5 h-5 text-red-500" />;
    return <File className="w-5 h-5 text-surface-400" />;
  };

  const formatSize = (bytes) => {
    if (!bytes) return '';
    const num = parseInt(bytes);
    if (num < 1024) return `${num} B`;
    if (num < 1024 * 1024) return `${(num / 1024).toFixed(1)} KB`;
    return `${(num / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="flex items-center gap-2 p-2.5 rounded-lg hover:bg-surface-50 cursor-grab active:cursor-grabbing border border-transparent hover:border-surface-200 transition-all duration-200 group"
    >
      <GripVertical className="w-3 h-3 text-surface-300 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />

      {file.thumbnailLink ? (
        <img
          src={file.thumbnailLink}
          alt={file.name}
          className="w-10 h-10 object-cover rounded-md bg-surface-100 flex-shrink-0"
          draggable={false}
        />
      ) : (
        <div className="w-10 h-10 bg-surface-100 rounded-md flex items-center justify-center flex-shrink-0">
          {getIcon()}
        </div>
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-surface-700 truncate">{file.name}</p>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-surface-400">{formatSize(file.size)}</span>
          <span className="text-[10px] text-surface-400">{formatDate(file.modifiedTime)}</span>
        </div>
      </div>
    </div>
  );
}

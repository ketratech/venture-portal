import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FileDropZone from './FileDropZone';
import {
  FileText,
  Users,
  Wallet,
  Wrench,
  Link,
  Trash2,
  ChevronDown,
  ChevronUp,
  Paperclip,
  X,
  ExternalLink,
  Image,
  File
} from 'lucide-react';

export default function EventCard({ event, clusterColor }) {
  const { state, dispatch } = useApp();
  const [expanded, setExpanded] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    try {
      const fileData = e.dataTransfer.getData('application/json');
      if (fileData) {
        const file = JSON.parse(fileData);
        // Check if already attached
        if (!event.attachedFiles.find(f => f.id === file.id)) {
          dispatch({
            type: 'ATTACH_FILE',
            payload: { eventId: event.id, file }
          });
        }
      }
    } catch (err) {
      console.error('Drop error:', err);
    }
  };

  const handleDetach = (fileId) => {
    dispatch({ type: 'DETACH_FILE', payload: { eventId: event.id, fileId } });
  };

  const handlePreview = (file) => {
    dispatch({ type: 'SET_MODAL', payload: { name: 'preview', value: file } });
  };

  const handleDelete = () => {
    if (window.confirm('Delete this event?')) {
      dispatch({ type: 'DELETE_EVENT', payload: event.id });
    }
  };

  const getFileIcon = (mimeType) => {
    if (mimeType?.startsWith('image/')) return <Image className="w-3.5 h-3.5" />;
    return <File className="w-3.5 h-3.5" />;
  };

  return (
    <div
      className={`event-cluster transition-all duration-200 ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: clusterColor }}
            />
            <h4 className="font-semibold text-surface-900 truncate">{event.title}</h4>
          </div>
          <p className="text-xs text-surface-400 mt-0.5 ml-4">{event.description}</p>
        </div>
        <div className="flex items-center gap-1 ml-2">
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1 hover:bg-surface-100 rounded-md transition-colors"
          >
            {expanded ? (
              <ChevronUp className="w-4 h-4 text-surface-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-surface-400" />
            )}
          </button>
          <button
            onClick={handleDelete}
            className="p-1 hover:bg-red-50 text-surface-400 hover:text-red-500 rounded-md transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="space-y-3 animate-fade-in ml-4">
          {event.efforts && (
            <div className="flex items-start gap-2">
              <Wrench className="w-4 h-4 text-surface-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-surface-500">Efforts</p>
                <p className="text-sm text-surface-700">{event.efforts}</p>
              </div>
            </div>
          )}
          {event.resources && (
            <div className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-surface-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-surface-500">Resources</p>
                <p className="text-sm text-surface-700">{event.resources}</p>
              </div>
            </div>
          )}
          {event.capital && (
            <div className="flex items-start gap-2">
              <Wallet className="w-4 h-4 text-surface-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-surface-500">Capital</p>
                <p className="text-sm text-surface-700">{event.capital}</p>
              </div>
            </div>
          )}
          {event.contacts && (
            <div className="flex items-start gap-2">
              <Users className="w-4 h-4 text-surface-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-surface-500">Contacts</p>
                <p className="text-sm text-surface-700">{event.contacts}</p>
              </div>
            </div>
          )}
          {event.references && (
            <div className="flex items-start gap-2">
              <Link className="w-4 h-4 text-surface-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-xs font-medium text-surface-500">References</p>
                <a
                  href={event.references}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
                >
                  {event.references}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Attached Files */}
      <div className="mt-3">
        <div className="flex items-center gap-2 mb-2">
          <Paperclip className="w-3.5 h-3.5 text-surface-400" />
          <span className="text-xs font-medium text-surface-500">
            Attached Files ({event.attachedFiles.length})
          </span>
        </div>
        {event.attachedFiles.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {event.attachedFiles.map(file => (
              <div
                key={file.id}
                className="file-chip group cursor-pointer hover:bg-primary-50 hover:border-primary-200 transition-colors"
                onClick={() => handlePreview(file)}
              >
                {getFileIcon(file.mimeType)}
                <span className="truncate max-w-[120px]">{file.name}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); handleDetach(file.id); }}
                  className="ml-0.5 p-0.5 hover:bg-red-100 hover:text-red-500 rounded transition-colors opacity-0 group-hover:opacity-100"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <FileDropZone
            isDragOver={isDragOver}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          />
        )}
      </div>
    </div>
  );
}

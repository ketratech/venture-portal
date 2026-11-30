import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import FileItem from './FileItem';
import { HardDrive, RefreshCw, Search, X, Upload, FileUp } from 'lucide-react';

export default function DrivePanel() {
  const { state, dispatch } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [uploading, setUploading] = useState(false);

  const filteredFiles = state.driveFiles.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const refreshFiles = () => {
    dispatch({ type: 'SET_DRIVE_LOADING', payload: true });
    fetch('/api/files')
      .then(r => r.json())
      .then(data => {
        dispatch({ type: 'SET_DRIVE_FILES', payload: data.files || [] });
      })
      .catch(err => {
        console.error('Failed to refresh:', err);
        dispatch({ type: 'SET_DRIVE_FILES', payload: [] });
      });
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result.split(',')[1];
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: file.name,
            mimeType: file.type,
            content: base64
          })
        });
        const data = await res.json();
        if (data.file) {
          dispatch({ type: 'SET_DRIVE_FILES', payload: [...state.driveFiles, data.file] });
        }
        setUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error('Upload failed:', err);
      setUploading(false);
    }
  };

  return (
    <aside className="w-80 bg-white border-l border-surface-200 flex flex-col animate-slide-in">
      <div className="flex items-center justify-between h-14 px-4 border-b border-surface-200">
        <div className="flex items-center gap-2">
          <HardDrive className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-surface-900 text-sm">Google Drive</h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={refreshFiles}
            className="p-1.5 hover:bg-surface-100 rounded-lg transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 text-surface-500 ${state.driveLoading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={() => dispatch({ type: 'TOGGLE_DRIVE_PANEL' })}
            className="p-1.5 hover:bg-surface-100 rounded-lg transition-colors"
          >
            <X className="w-4 h-4 text-surface-500" />
          </button>
        </div>
      </div>

      <div className="p-3 border-b border-surface-200 space-y-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search files..."
            className="w-full pl-9 pr-3 py-2 bg-surface-50 border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
        <label className="flex items-center justify-center gap-2 w-full py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors cursor-pointer">
          <Upload className="w-4 h-4" />
          {uploading ? 'Uploading...' : 'Upload File'}
          <input
            type="file"
            className="hidden"
            onChange={handleFileUpload}
            disabled={uploading}
          />
        </label>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3">
        {state.driveLoading ? (
          <div className="flex items-center justify-center py-8">
            <RefreshCw className="w-6 h-6 text-surface-300 animate-spin" />
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="text-center py-8">
            <FileUp className="w-8 h-8 text-surface-300 mx-auto mb-2" />
            <p className="text-sm text-surface-400">
              {searchQuery ? 'No files match your search' : 'No files in Drive'}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFiles.map(file => (
              <FileItem key={file.id} file={file} />
            ))}
          </div>
        )}
      </div>

      <div className="p-3 border-t border-surface-200">
        <p className="text-xs text-surface-400 text-center">
          {state.driveFiles.length} files total
        </p>
      </div>
    </aside>
  );
}

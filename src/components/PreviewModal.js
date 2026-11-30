import React from 'react';
import { useApp } from '../context/AppContext';
import { X, ExternalLink, Download, FileText, Image } from 'lucide-react';

export default function PreviewModal() {
  const { state, dispatch } = useApp();
  const file = state.modals.preview;

  if (!file) return null;

  const close = () => dispatch({ type: 'SET_MODAL', payload: { name: 'preview', value: null } });

  const isImage = file.mimeType?.startsWith('image/');
  const isPDF = file.mimeType === 'application/pdf';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-surface-200">
          <div className="flex items-center gap-3">
            {isImage ? (
              <Image className="w-5 h-5 text-emerald-500" />
            ) : (
              <FileText className="w-5 h-5 text-red-500" />
            )}
            <div>
              <h3 className="font-semibold text-surface-900">{file.name}</h3>
              <p className="text-xs text-surface-400">
                {file.mimeType} {file.size && `(${file.size} bytes)`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={`https://drive.google.com/file/d/${file.id}/view`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 hover:bg-surface-100 rounded-lg transition-colors"
              title="Open in Drive"
            >
              <ExternalLink className="w-4 h-4 text-surface-500" />
            </a>
            <button
              onClick={close}
              className="p-2 hover:bg-surface-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-surface-500" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-4 bg-surface-50 flex items-center justify-center min-h-[300px]">
          {isImage ? (
            <img
              src={file.thumbnailLink || `https://drive.google.com/thumbnail?id=${file.id}`}
              alt={file.name}
              className="max-w-full max-h-[60vh] object-contain rounded-lg shadow-sm"
            />
          ) : isPDF ? (
            <iframe
              src={`https://drive.google.com/file/d/${file.id}/preview`}
              title={file.name}
              className="w-full h-[60vh] rounded-lg border border-surface-200"
            />
          ) : (
            <div className="text-center">
              <FileText className="w-16 h-16 text-surface-300 mx-auto mb-4" />
              <p className="text-surface-500">Preview not available for this file type</p>
              <a
                href={`https://drive.google.com/file/d/${file.id}/view`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-4 inline-flex"
              >
                <ExternalLink className="w-4 h-4" />
                Open in Google Drive
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

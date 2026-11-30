import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BookOpen, FileText, FlaskConical, Lightbulb, Plus, Trash2, Tag } from 'lucide-react';

const initialDocs = [
  { id: 1, title: 'Q1 Market Analysis', type: 'report', tags: ['market', 'q1'], date: '2024-01-15' },
  { id: 2, title: 'User Interview Findings', type: 'study', tags: ['ux', 'interviews'], date: '2024-01-12' },
  { id: 3, title: 'Competitive Landscape', type: 'analysis', tags: ['competition'], date: '2024-01-10' },
  { id: 4, title: 'Technical Feasibility', type: 'report', tags: ['tech', 'feasibility'], date: '2024-01-08' },
];

const experiments = [
  { id: 1, name: 'A/B Pricing Test', status: 'running', participants: 1200, conversion: '+3.2%' },
  { id: 2, name: 'Onboarding Flow v2', status: 'completed', participants: 800, conversion: '+5.1%' },
  { id: 3, name: 'Email Campaign', status: 'planned', participants: 0, conversion: '-' },
];

export default function ResearchPage() {
  const { state } = useApp();
  const { research } = state.kpiData;
  const [docs, setDocs] = useState(initialDocs);
  const [newDoc, setNewDoc] = useState('');

  const addDoc = () => {
    if (!newDoc.trim()) return;
    setDocs([...docs, {
      id: Date.now(),
      title: newDoc,
      type: 'document',
      tags: ['new'],
      date: new Date().toISOString().split('T')[0]
    }]);
    setNewDoc('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-surface-900">Research</h2>
        <p className="text-surface-500 mt-1">Documents, experiments, and insights</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="kpi-value">{research.docsCount}</p>
              <p className="kpi-label">Documents</p>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-50 rounded-lg flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="kpi-value">{research.experiments}</p>
              <p className="kpi-label">Experiments</p>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="kpi-value">{research.insights}</p>
              <p className="kpi-label">Insights</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary-600" />
              <h3 className="font-semibold text-surface-900">Documents</h3>
            </div>
          </div>
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newDoc}
              onChange={e => setNewDoc(e.target.value)}
              placeholder="New document title..."
              className="input-field flex-1"
              onKeyDown={e => e.key === 'Enter' && addDoc()}
            />
            <button onClick={addDoc} className="btn-primary">
              <Plus className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {docs.map(doc => (
              <div key={doc.id} className="flex items-center justify-between p-3 bg-surface-50 rounded-lg group">
                <div className="flex items-center gap-3">
                  <FileText className="w-4 h-4 text-surface-400" />
                  <div>
                    <p className="text-sm font-medium text-surface-900">{doc.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      {doc.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-surface-200 text-surface-600 px-1.5 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                      <span className="text-[10px] text-surface-400">{doc.date}</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setDocs(docs.filter(d => d.id !== doc.id))}
                  className="p-1.5 hover:bg-red-50 text-surface-400 hover:text-red-500 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="w-5 h-5 text-primary-600" />
              <h3 className="font-semibold text-surface-900">Experiments</h3>
            </div>
          </div>
          <div className="space-y-2">
            {experiments.map(exp => (
              <div key={exp.id} className="p-3 bg-surface-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-surface-900">{exp.name}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    exp.status === 'running' ? 'bg-blue-50 text-blue-600' :
                    exp.status === 'completed' ? 'bg-emerald-50 text-emerald-600' :
                    'bg-surface-100 text-surface-500'
                  }`}>
                    {exp.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 mt-2">
                  <span className="text-xs text-surface-500">{exp.participants} participants</span>
                  <span className="text-xs font-medium text-emerald-600">{exp.conversion}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

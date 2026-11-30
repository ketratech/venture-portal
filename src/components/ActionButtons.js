import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Hammer, GraduationCap, X, Plus, Save } from 'lucide-react';

export default function ActionButtons() {
  const { state, dispatch } = useApp();
  const [formData, setFormData] = useState({});

  const closeModal = () => dispatch({ type: 'CLOSE_ALL_MODALS' });

  const handleSubmit = (type) => {
    const newEvent = {
      id: `evt-${Date.now()}`,
      clusterId: type === 'product' ? 'company-proprietary' : 'project-running-money',
      title: formData.title || 'Untitled',
      description: formData.description || '',
      efforts: formData.efforts || '',
      resources: formData.resources || '',
      capital: formData.capital || '',
      contacts: formData.contacts || '',
      references: formData.references || '',
      attachedFiles: []
    };
    dispatch({ type: 'ADD_EVENT', payload: newEvent });
    setFormData({});
    closeModal();
  };

  const inputFields = [
    { key: 'title', label: 'Title', placeholder: 'Enter title...' },
    { key: 'description', label: 'Description', placeholder: 'Enter description...', textarea: true },
    { key: 'efforts', label: 'Efforts', placeholder: 'Team members required...' },
    { key: 'resources', label: 'Resources', placeholder: 'Tools, infrastructure...' },
    { key: 'capital', label: 'Capital', placeholder: 'Budget allocation...' },
    { key: 'contacts', label: 'Contacts', placeholder: 'Key stakeholders...' },
    { key: 'references', label: 'References', placeholder: 'Links, docs...' }
  ];

  const renderModal = (type) => {
    const isProduct = type === 'product';
    const isOpen = isProduct ? state.modals.buildProduct : state.modals.sellLearn;
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between p-5 border-b border-surface-200">
            <h3 className="text-lg font-semibold text-surface-900">
              {isProduct ? 'Build Product' : 'Sell / Learn'}
            </h3>
            <button onClick={closeModal} className="p-1 hover:bg-surface-100 rounded-lg transition-colors">
              <X className="w-5 h-5 text-surface-500" />
            </button>
          </div>
          <div className="p-5 space-y-4">
            {inputFields.map(field => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-surface-700 mb-1.5">{field.label}</label>
                {field.textarea ? (
                  <textarea
                    value={formData[field.key] || ''}
                    onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    rows={3}
                    className="input-field resize-none"
                  />
                ) : (
                  <input
                    type="text"
                    value={formData[field.key] || ''}
                    onChange={e => setFormData({ ...formData, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="input-field"
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-end gap-3 p-5 border-t border-surface-200">
            <button onClick={closeModal} className="btn-secondary">Cancel</button>
            <button onClick={() => handleSubmit(type)} className="btn-primary">
              <Save className="w-4 h-4" />
              Create Event
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => dispatch({ type: 'SET_MODAL', payload: { name: 'buildProduct', value: true } })}
        className="btn-primary"
      >
        <Hammer className="w-4 h-4" />
        Build Product
      </button>
      <button
        onClick={() => dispatch({ type: 'SET_MODAL', payload: { name: 'sellLearn', value: true } })}
        className="btn-secondary"
      >
        <GraduationCap className="w-4 h-4" />
        Sell / Learn
      </button>
      {renderModal('product')}
      {renderModal('learn')}
    </div>
  );
}

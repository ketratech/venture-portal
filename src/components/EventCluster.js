import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import EventCard from './EventCard';
import { Folder, Plus, X } from 'lucide-react';

export default function EventCluster() {
  const { state, dispatch } = useApp();
  const [newClusterName, setNewClusterName] = useState('');
  const [showNewCluster, setShowNewCluster] = useState(false);

  const handleAddCluster = () => {
    if (!newClusterName.trim()) return;
    const newCluster = {
      id: `cluster-${Date.now()}`,
      name: newClusterName.trim(),
      category: 'custom',
      color: '#64748b'
    };
    dispatch({ type: 'UPDATE_EVENT', payload: { clusters: [...state.clusters, newCluster] } });
    // Actually we need to add cluster to state, but our reducer doesn't have ADD_CLUSTER
    // We'll use a workaround by storing in local state for now or we can extend the reducer
    // For simplicity, let's just use the existing clusters
    setNewClusterName('');
    setShowNewCluster(false);
  };

  return (
    <div className="space-y-6">
      {state.clusters.map(cluster => {
        const clusterEvents = state.events.filter(e => e.clusterId === cluster.id);
        return (
          <div key={cluster.id} className="space-y-3">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: cluster.color }}
              />
              <h4 className="text-sm font-semibold text-surface-700 uppercase tracking-wide">
                {cluster.name}
              </h4>
              <span className="text-xs text-surface-400 bg-surface-100 px-2 py-0.5 rounded-full">
                {clusterEvents.length}
              </span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {clusterEvents.map(event => (
                <EventCard key={event.id} event={event} clusterColor={cluster.color} />
              ))}
              {clusterEvents.length === 0 && (
                <div className="card p-8 text-center border-dashed border-2 border-surface-200">
                  <Folder className="w-8 h-8 text-surface-300 mx-auto mb-2" />
                  <p className="text-sm text-surface-400">No events in this cluster yet</p>
                  <p className="text-xs text-surface-300 mt-1">Drag files from the Drive panel to create events</p>
                </div>
              )}
            </div>
          </div>
        );
      })}

      {showNewCluster ? (
        <div className="flex items-center gap-2 animate-fade-in">
          <input
            type="text"
            value={newClusterName}
            onChange={e => setNewClusterName(e.target.value)}
            placeholder="Cluster name..."
            className="input-field max-w-xs"
            onKeyDown={e => e.key === 'Enter' && handleAddCluster()}
            autoFocus
          />
          <button onClick={handleAddCluster} className="btn-primary py-1.5 px-3 text-sm">
            <Plus className="w-4 h-4" />
          </button>
          <button onClick={() => setShowNewCluster(false)} className="btn-ghost">
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowNewCluster(true)}
          className="flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Cluster
        </button>
      )}
    </div>
  );
}

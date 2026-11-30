import React from 'react';
import KPISection from './KPISection';
import ActionButtons from './ActionButtons';
import TimelineBoard from './TimelineBoard';
import EventCluster from './EventCluster';

export default function VenturePage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-surface-900">Venture</h2>
          <p className="text-surface-500 mt-1">Track projects, events, and progress</p>
        </div>
      </div>

      <KPISection />
      <ActionButtons />
      <TimelineBoard />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-surface-900">Ongoing</h3>
        <EventCluster />
      </div>
    </div>
  );
}

import React from 'react';
import { useApp } from '../context/AppContext';
import { HardDrive, PanelRightClose, PanelRightOpen, Bell, Search } from 'lucide-react';

export default function Topbar() {
  const { state, dispatch } = useApp();

  const pageTitles = {
    dashboard: 'Dashboard',
    venture: 'Venture',
    tech: 'Tech',
    research: 'Research',
    contacts: 'Contacts'
  };

  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-surface-200">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-surface-900">{pageTitles[state.currentPage]}</h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-1.5 bg-surface-50 border border-surface-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
          />
        </div>

        <button className="relative p-2 hover:bg-surface-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-surface-500" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <button
          onClick={() => dispatch({ type: 'TOGGLE_DRIVE_PANEL' })}
          className="p-2 hover:bg-surface-100 rounded-lg transition-colors"
          title="Toggle Drive Panel"
        >
          {state.drivePanelOpen ? (
            <PanelRightClose className="w-5 h-5 text-surface-500" />
          ) : (
            <PanelRightOpen className="w-5 h-5 text-surface-500" />
          )}
        </button>

        <div className="flex items-center gap-2 pl-3 border-l border-surface-200">
          <div className="w-8 h-8 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center text-sm font-semibold">
            U1
          </div>
          <span className="text-sm text-surface-600 hidden md:block">User One</span>
        </div>
      </div>
    </header>
  );
}

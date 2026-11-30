import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  Rocket,
  Cpu,
  BookOpen,
  Users,
  ChevronLeft,
  ChevronRight,
  HardDrive
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'venture', label: 'Venture', icon: Rocket },
  { id: 'tech', label: 'Tech', icon: Cpu },
  { id: 'research', label: 'Research', icon: BookOpen },
  { id: 'contacts', label: 'Contacts', icon: Users },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();

  return (
    <aside
      className={`flex flex-col bg-white border-r border-surface-200 transition-all duration-300 ${
        state.sidebarCollapsed ? 'w-16' : 'w-60'
      }`}
    >
      <div className="flex items-center justify-between h-16 px-4 border-b border-surface-200">
        {!state.sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <Rocket className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-surface-900 text-sm">Venture Portal</span>
          </div>
        )}
        {state.sidebarCollapsed && (
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mx-auto">
            <Rocket className="w-5 h-5 text-white" />
          </div>
        )}
        {!state.sidebarCollapsed && (
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
            className="p-1 hover:bg-surface-100 rounded-md transition-colors"
          >
            <ChevronLeft className="w-4 h-4 text-surface-400" />
          </button>
        )}
      </div>

      {state.sidebarCollapsed && (
        <button
          onClick={() => dispatch({ type: 'TOGGLE_SIDEBAR' })}
          className="p-2 mx-auto mt-2 hover:bg-surface-100 rounded-md transition-colors"
        >
          <ChevronRight className="w-4 h-4 text-surface-400" />
        </button>
      )}

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = state.currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: item.id })}
              className={`sidebar-item w-full ${isActive ? 'active' : ''}`}
              title={state.sidebarCollapsed ? item.label : ''}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-surface-500'}`} />
              {!state.sidebarCollapsed && <span className="text-sm">{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-surface-200">
        <button
          onClick={() => dispatch({ type: 'TOGGLE_DRIVE_PANEL' })}
          className={`sidebar-item w-full ${state.drivePanelOpen ? 'active' : ''}`}
          title={state.sidebarCollapsed ? 'Drive Panel' : ''}
        >
          <HardDrive className={`w-5 h-5 ${state.drivePanelOpen ? 'text-primary-600' : 'text-surface-500'}`} />
          {!state.sidebarCollapsed && <span className="text-sm">Drive Panel</span>}
        </button>
      </div>
    </aside>
  );
}

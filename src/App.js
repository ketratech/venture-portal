import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import VenturePage from './components/VenturePage';
import TechPage from './components/TechPage';
import ResearchPage from './components/ResearchPage';
import ContactsPage from './components/ContactsPage';
import DrivePanel from './components/DrivePanel';
import PreviewModal from './components/PreviewModal';

function AppContent() {
  const { state } = useApp();

  const renderPage = () => {
    switch (state.currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'venture': return <VenturePage />;
      case 'tech': return <TechPage />;
      case 'research': return <ResearchPage />;
      case 'contacts': return <ContactsPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-surface-50">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <Topbar />
        <div className="flex flex-1 overflow-hidden">
          <main className="flex-1 overflow-y-auto scrollbar-thin p-6">
            <div className="animate-fade-in">
              {renderPage()}
            </div>
          </main>
          {state.drivePanelOpen && <DrivePanel />}
        </div>
      </div>
      <PreviewModal />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;

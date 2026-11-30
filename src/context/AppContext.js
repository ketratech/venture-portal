import React, { createContext, useContext, useReducer, useEffect } from 'react';

const STORAGE_KEY = 'venture-portal-data';

const initialState = {
  currentPage: 'dashboard',
  sidebarCollapsed: false,
  drivePanelOpen: true,
  driveFiles: [],
  driveLoading: false,
  clusters: [
    { id: 'project-running-money', name: 'Project (Running Money)', category: 'project', color: '#3b82f6' },
    { id: 'company-proprietary', name: 'Company Proprietary Products', category: 'product', color: '#10b981' }
  ],
  events: [
    {
      id: 'evt-1',
      clusterId: 'project-running-money',
      title: 'Q1 Revenue Initiative',
      description: 'Focus on increasing recurring revenue through enterprise partnerships and upselling existing clients.',
      efforts: '2 engineers, 1 PM, 1 sales lead',
      resources: 'AWS infrastructure, Salesforce CRM',
      capital: '$45,000 allocated',
      contacts: 'Sarah Chen (Enterprise), Mike Ross (Sales)',
      references: 'https://docs.example.com/q1-revenue',
      attachedFiles: []
    },
    {
      id: 'evt-2',
      clusterId: 'project-running-money',
      title: 'Market Expansion - APAC',
      description: 'Expand operations into Singapore and Tokyo markets with localized product offerings.',
      efforts: '3 engineers, 2 marketing, 1 legal',
      resources: 'Regional AWS, translation services',
      capital: '$120,000 allocated',
      contacts: 'Yuki Tanaka (Tokyo), Lim Wei (Singapore)',
      references: 'https://docs.example.com/apac-expansion',
      attachedFiles: []
    },
    {
      id: 'evt-3',
      clusterId: 'company-proprietary',
      title: 'Internal Analytics Platform',
      description: 'Build proprietary analytics dashboard for real-time business intelligence and decision making.',
      efforts: '4 engineers, 1 data scientist',
      resources: 'PostgreSQL, Redis, Grafana',
      capital: '$80,000 allocated',
      contacts: 'Alex Kumar (Data), Jamie Lee (Engineering)',
      references: 'https://docs.example.com/analytics-platform',
      attachedFiles: []
    },
    {
      id: 'evt-4',
      clusterId: 'company-proprietary',
      title: 'AI Content Generator',
      description: 'Develop internal AI tool for automated content generation and marketing copy optimization.',
      efforts: '2 ML engineers, 1 frontend, 1 PM',
      resources: 'OpenAI API, GPU instances',
      capital: '$65,000 allocated',
      contacts: 'Dr. Nina Patel (ML), Tom Wright (Product)',
      references: 'https://docs.example.com/ai-content',
      attachedFiles: []
    }
  ],
  tasks: [
    { id: 'task-1', title: 'Finalize Q1 budget', date: '2024-01-20', completed: true },
    { id: 'task-2', title: 'Hire senior engineer', date: '2024-01-25', completed: false },
    { id: 'task-3', title: 'Launch beta analytics', date: '2024-02-01', completed: false },
    { id: 'task-4', title: 'APAC legal review', date: '2024-02-10', completed: false },
    { id: 'task-5', title: 'AI model training', date: '2024-02-15', completed: false },
    { id: 'task-6', title: 'Investor update deck', date: '2024-02-20', completed: false }
  ],
  kpiData: {
    venture: { activeProjects: 5, revenue: 125000, growth: '+12%' },
    tech: { builds: 12, deployments: 8, uptime: '99.9%' },
    research: { docsCount: 34, experiments: 8, insights: 15 },
    contacts: { totalConnections: 156, newThisMonth: 23, meetings: 45 }
  },
  modals: {
    buildProduct: false,
    sellLearn: false,
    preview: null
  }
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...initialState, ...parsed, currentPage: parsed.currentPage || 'dashboard' };
    }
  } catch (e) {
    console.error('Failed to load state:', e);
  }
  return initialState;
}

function saveState(state) {
  try {
    const { driveFiles, driveLoading, modals, ...persistState } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(persistState));
  } catch (e) {
    console.error('Failed to save state:', e);
  }
}

function appReducer(state, action) {
  let newState;
  switch (action.type) {
    case 'SET_PAGE':
      newState = { ...state, currentPage: action.payload };
      break;
    case 'TOGGLE_SIDEBAR':
      newState = { ...state, sidebarCollapsed: !state.sidebarCollapsed };
      break;
    case 'TOGGLE_DRIVE_PANEL':
      newState = { ...state, drivePanelOpen: !state.drivePanelOpen };
      break;
    case 'SET_DRIVE_FILES':
      newState = { ...state, driveFiles: action.payload, driveLoading: false };
      break;
    case 'SET_DRIVE_LOADING':
      newState = { ...state, driveLoading: action.payload };
      break;
    case 'ADD_EVENT':
      newState = { ...state, events: [...state.events, action.payload] };
      break;
    case 'UPDATE_EVENT':
      newState = {
        ...state,
        events: state.events.map(e => e.id === action.payload.id ? { ...e, ...action.payload } : e)
      };
      break;
    case 'DELETE_EVENT':
      newState = { ...state, events: state.events.filter(e => e.id !== action.payload) };
      break;
    case 'ATTACH_FILE':
      newState = {
        ...state,
        events: state.events.map(e =>
          e.id === action.payload.eventId
            ? { ...e, attachedFiles: [...e.attachedFiles, action.payload.file] }
            : e
        )
      };
      break;
    case 'DETACH_FILE':
      newState = {
        ...state,
        events: state.events.map(e =>
          e.id === action.payload.eventId
            ? { ...e, attachedFiles: e.attachedFiles.filter(f => f.id !== action.payload.fileId) }
            : e
        )
      };
      break;
    case 'ADD_TASK':
      newState = { ...state, tasks: [...state.tasks, action.payload] };
      break;
    case 'UPDATE_TASK':
      newState = {
        ...state,
        tasks: state.tasks.map(t => t.id === action.payload.id ? { ...t, ...action.payload } : t)
      };
      break;
    case 'DELETE_TASK':
      newState = { ...state, tasks: state.tasks.filter(t => t.id !== action.payload) };
      break;
    case 'UPDATE_KPI':
      newState = {
        ...state,
        kpiData: { ...state.kpiData, [action.payload.section]: { ...state.kpiData[action.payload.section], ...action.payload.data } }
      };
      break;
    case 'SET_MODAL':
      newState = { ...state, modals: { ...state.modals, [action.payload.name]: action.payload.value } };
      break;
    case 'CLOSE_ALL_MODALS':
      newState = { ...state, modals: { buildProduct: false, sellLearn: false, preview: null } };
      break;
    case 'RESET_DATA':
      newState = initialState;
      break;
    default:
      return state;
  }
  saveState(newState);
  return newState;
}

const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, loadState);

  useEffect(() => {
    // Fetch drive files on mount
    dispatch({ type: 'SET_DRIVE_LOADING', payload: true });
    fetch('/api/files')
      .then(r => r.json())
      .then(data => {
        dispatch({ type: 'SET_DRIVE_FILES', payload: data.files || [] });
      })
      .catch(err => {
        console.error('Failed to fetch drive files:', err);
        dispatch({ type: 'SET_DRIVE_FILES', payload: [] });
      });
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

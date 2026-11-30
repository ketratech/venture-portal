import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Rocket,
  Cpu,
  BookOpen,
  Users,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  GitBranch,
  FileText,
  MessageSquare
} from 'lucide-react';

const sections = [
  {
    id: 'venture',
    title: 'Venture',
    icon: Rocket,
    color: 'bg-blue-50 text-blue-600',
    iconBg: 'bg-blue-100',
    kpis: [
      { label: 'Active Projects', value: '5', trend: '+2', trendUp: true },
      { label: 'Revenue', value: '$125K', trend: '+12%', trendUp: true },
      { label: 'Growth', value: '23%', trend: '+5%', trendUp: true }
    ],
    recent: ['Q1 Revenue Initiative', 'APAC Market Expansion']
  },
  {
    id: 'tech',
    title: 'Tech',
    icon: Cpu,
    color: 'bg-emerald-50 text-emerald-600',
    iconBg: 'bg-emerald-100',
    kpis: [
      { label: 'Builds', value: '12', trend: '+3', trendUp: true },
      { label: 'Deployments', value: '8', trend: '+1', trendUp: true },
      { label: 'Uptime', value: '99.9%', trend: '0%', trendUp: true }
    ],
    recent: ['Analytics Platform v2', 'AI Content Generator']
  },
  {
    id: 'research',
    title: 'Research',
    icon: BookOpen,
    color: 'bg-amber-50 text-amber-600',
    iconBg: 'bg-amber-100',
    kpis: [
      { label: 'Documents', value: '34', trend: '+8', trendUp: true },
      { label: 'Experiments', value: '8', trend: '+2', trendUp: true },
      { label: 'Insights', value: '15', trend: '+4', trendUp: true }
    ],
    recent: ['User Behavior Study', 'Competitive Analysis']
  },
  {
    id: 'contacts',
    title: 'Contacts',
    icon: Users,
    color: 'bg-violet-50 text-violet-600',
    iconBg: 'bg-violet-100',
    kpis: [
      { label: 'Connections', value: '156', trend: '+23', trendUp: true },
      { label: 'New This Month', value: '23', trend: '+5', trendUp: true },
      { label: 'Meetings', value: '45', trend: '+12', trendUp: true }
    ],
    recent: ['Sarah Chen (Enterprise)', 'Yuki Tanaka (Tokyo)']
  }
];

export default function Dashboard() {
  const { dispatch } = useApp();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-surface-900">Welcome back</h2>
          <p className="text-surface-500 mt-1">Here is what is happening across your organization</p>
        </div>
        <div className="text-sm text-surface-400">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {sections.map(section => {
          const Icon = section.icon;
          return (
            <div
              key={section.id}
              onClick={() => dispatch({ type: 'SET_PAGE', payload: section.id })}
              className="card p-5 cursor-pointer hover:shadow-lg transition-all duration-200 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${section.iconBg} rounded-lg flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${section.color.split(' ')[1]}`} />
                </div>
                <ArrowUpRight className="w-5 h-5 text-surface-300 group-hover:text-primary-500 transition-colors" />
              </div>

              <h3 className="text-lg font-semibold text-surface-900 mb-3">{section.title}</h3>

              <div className="space-y-2">
                {section.kpis.slice(0, 2).map((kpi, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm text-surface-500">{kpi.label}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-surface-900">{kpi.value}</span>
                      <span className={`text-xs flex items-center ${kpi.trendUp ? 'text-emerald-600' : 'text-red-500'}`}>
                        {kpi.trendUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {kpi.trend}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-surface-100">
                <p className="text-xs text-surface-400 mb-1.5">Recent activity</p>
                <div className="space-y-1">
                  {section.recent.map((item, idx) => (
                    <div key={idx} className="text-xs text-surface-600 truncate">{item}</div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="card p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-surface-900">Activity Overview</h3>
            <span className="text-xs text-surface-400">Last 30 days</span>
          </div>
          <div className="h-48 flex items-end justify-between gap-2 px-2">
            {[35, 55, 40, 70, 45, 60, 80, 50, 65, 75, 55, 85].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full bg-primary-200 rounded-t-md hover:bg-primary-300 transition-colors relative group"
                  style={{ height: `${h * 1.8}px` }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {h} activities
                  </div>
                </div>
                <span className="text-[10px] text-surface-400">{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-surface-900">Quick Stats</h3>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-surface-900">Active Projects</p>
                <p className="text-xs text-surface-500">5 running, 2 pending</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-50 rounded-lg flex items-center justify-center">
                <GitBranch className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-surface-900">Code Builds</p>
                <p className="text-xs text-surface-500">12 builds this week</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-50 rounded-lg flex items-center justify-center">
                <FileText className="w-4 h-4 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-surface-900">Research Docs</p>
                <p className="text-xs text-surface-500">34 documents created</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-violet-50 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-violet-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-surface-900">New Contacts</p>
                <p className="text-xs text-surface-500">23 connections added</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { useApp } from '../context/AppContext';
import { Rocket, Target, Calendar, DollarSign, TrendingUp } from 'lucide-react';

export default function KPISection() {
  const { state } = useApp();
  const { venture, tech } = state.kpiData;

  const completionRate = Math.round(
    (state.tasks.filter(t => t.completed).length / Math.max(state.tasks.length, 1)) * 100
  );

  const kpis = [
    {
      label: 'Active Projects',
      value: venture.activeProjects.toString(),
      icon: Rocket,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      trend: '+2'
    },
    {
      label: 'Completion Rate',
      value: `${completionRate}%`,
      icon: Target,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      trend: '+8%'
    },
    {
      label: 'Active Tasks',
      value: state.tasks.filter(t => !t.completed).length.toString(),
      icon: Calendar,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      trend: '-3'
    },
    {
      label: 'Revenue',
      value: `$${(venture.revenue / 1000).toFixed(0)}K`,
      icon: DollarSign,
      color: 'text-violet-600',
      bg: 'bg-violet-50',
      trend: venture.growth
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((kpi, idx) => {
        const Icon = kpi.icon;
        return (
          <div key={idx} className="kpi-card">
            <div className="flex items-center justify-between">
              <div className={`w-10 h-10 ${kpi.bg} rounded-lg flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${kpi.color}`} />
              </div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {kpi.trend}
              </span>
            </div>
            <div>
              <p className="kpi-value">{kpi.value}</p>
              <p className="kpi-label">{kpi.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

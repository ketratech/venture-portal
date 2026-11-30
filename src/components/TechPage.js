import React from 'react';
import { useApp } from '../context/AppContext';
import { Cpu, GitBranch, Server, Shield, Zap, Code, Activity, CheckCircle, AlertCircle } from 'lucide-react';

const builds = [
  { id: 1, name: 'Analytics Platform v2.1', status: 'success', branch: 'main', time: '2h ago', duration: '4m 32s' },
  { id: 2, name: 'AI Content API', status: 'success', branch: 'feature/ai-v3', time: '5h ago', duration: '3m 12s' },
  { id: 3, name: 'Mobile App Release', status: 'failed', branch: 'release/1.4', time: '8h ago', duration: '12m 45s' },
  { id: 4, name: 'Auth Service Patch', status: 'success', branch: 'hotfix/auth', time: '1d ago', duration: '2m 18s' },
  { id: 5, name: 'Data Pipeline', status: 'running', branch: 'main', time: 'Just now', duration: '1m 20s' },
];

const deployments = [
  { id: 1, env: 'Production', service: 'API Gateway', version: 'v2.1.4', status: 'healthy', uptime: '99.99%' },
  { id: 2, env: 'Production', service: 'Web App', version: 'v1.4.2', status: 'healthy', uptime: '99.95%' },
  { id: 3, env: 'Staging', service: 'AI Service', version: 'v0.8.1-beta', status: 'warning', uptime: '98.50%' },
  { id: 4, env: 'Staging', service: 'Analytics', version: 'v2.0.0-rc', status: 'healthy', uptime: '99.80%' },
];

export default function TechPage() {
  const { state } = useApp();
  const { tech } = state.kpiData;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-surface-900">Tech</h2>
        <p className="text-surface-500 mt-1">Builds, deployments, and infrastructure</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
              <GitBranch className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="kpi-value">{tech.builds}</p>
              <p className="kpi-label">Total Builds</p>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Server className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="kpi-value">{tech.deployments}</p>
              <p className="kpi-label">Deployments</p>
            </div>
          </div>
        </div>
        <div className="kpi-card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-violet-50 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="kpi-value">{tech.uptime}</p>
              <p className="kpi-label">Uptime</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Code className="w-5 h-5 text-primary-600" />
              <h3 className="font-semibold text-surface-900">Recent Builds</h3>
            </div>
          </div>
          <div className="space-y-2">
            {builds.map(build => (
              <div key={build.id} className="flex items-center justify-between p-3 bg-surface-50 rounded-lg">
                <div className="flex items-center gap-3">
                  {build.status === 'success' && <CheckCircle className="w-4 h-4 text-emerald-500" />}
                  {build.status === 'failed' && <AlertCircle className="w-4 h-4 text-red-500" />}
                  {build.status === 'running' && <Activity className="w-4 h-4 text-amber-500 animate-pulse" />}
                  <div>
                    <p className="text-sm font-medium text-surface-900">{build.name}</p>
                    <p className="text-xs text-surface-400">{build.branch} {build.time}</p>
                  </div>
                </div>
                <span className="text-xs text-surface-500 font-mono">{build.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-primary-600" />
              <h3 className="font-semibold text-surface-900">Deployments</h3>
            </div>
          </div>
          <div className="space-y-2">
            {deployments.map(dep => (
              <div key={dep.id} className="flex items-center justify-between p-3 bg-surface-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${
                    dep.status === 'healthy' ? 'bg-emerald-500' : 'bg-amber-500'
                  }`} />
                  <div>
                    <p className="text-sm font-medium text-surface-900">{dep.service}</p>
                    <p className="text-xs text-surface-400">{dep.env} {dep.version}</p>
                  </div>
                </div>
                <span className="text-xs font-medium text-surface-600">{dep.uptime}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-surface-900">System Health</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'API Latency', value: '45ms', status: 'good' },
            { label: 'DB Connections', value: '24/100', status: 'good' },
            { label: 'Queue Depth', value: '12', status: 'warning' },
            { label: 'Error Rate', value: '0.02%', status: 'good' },
          ].map((metric, i) => (
            <div key={i} className="p-3 bg-surface-50 rounded-lg">
              <p className="text-xs text-surface-500">{metric.label}</p>
              <p className={`text-lg font-semibold ${
                metric.status === 'good' ? 'text-emerald-600' : 'text-amber-600'
              }`}>
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

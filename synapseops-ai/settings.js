import { useEffect, useState } from 'react';
import { ShieldCheck, KeyRound } from 'lucide-react';
import AppShell from '../components/AppShell/AppShell';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';
import { useAuthStore } from '../store/authStore';
import api from '../services/api';

function SettingsContent() {
  const { user } = useAuthStore();
  const [health, setHealth] = useState(null);
  const [budget, setBudget] = useState(user?.aiBudgetUsd ?? 5);

  useEffect(() => {
    api.get('/health').catch(() => {});
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/health`).then((r) => r.json()).then((d) => setHealth(d.data)).catch(() => {});
  }, []);

  return (
    <AppShell title="Settings">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <h3 className="mb-4 text-sm font-semibold">Profile</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">Name</dt><dd>{user?.name}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Email</dt><dd>{user?.email}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Role</dt><dd className="capitalize">{user?.role}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Plan</dt><dd className="capitalize">{user?.plan}</dd></div>
          </dl>
        </div>

        <div className="card p-5">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold"><ShieldCheck size={16} className="text-emerald-500" /> Security &amp; Health</h3>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">API status</dt><dd>{health?.status || 'checking…'}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Queue mode</dt><dd className="capitalize">{health?.queueMode || '—'}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">LangGraph</dt><dd>{health?.langGraph || '—'}</dd></div>
          </dl>
          <p className="mt-3 flex items-center gap-1 text-xs text-slate-400"><KeyRound size={12} /> Credentials are AES-256-GCM encrypted at rest and never logged.</p>
        </div>

        <div className="card p-5 lg:col-span-2">
          <h3 className="mb-2 text-sm font-semibold">AI Budget Alert</h3>
          <p className="mb-3 text-xs text-slate-500">Get notified when estimated AI spend crosses this monthly threshold.</p>
          <div className="flex max-w-xs items-center gap-2">
            <span className="text-sm text-slate-400">$</span>
            <input type="number" className="input" value={budget} onChange={(e) => setBudget(e.target.value)} />
            <button className="btn-secondary shrink-0">Save</button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

export default function Settings() {
  return (
    <ProtectedRoute>
      <SettingsContent />
    </ProtectedRoute>
  );
}

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PlusCircle } from 'lucide-react';
import AppShell from '../components/AppShell/AppShell';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';
import MetricGrid from '../components/MetricGrid/MetricGrid';
import UsageMeter from '../components/UsageMeter/UsageMeter';
import api from '../services/api';

const STATUS_COLOR = {
  COMPLETED: 'bg-emerald-50 text-emerald-700',
  RUNNING: 'bg-blue-50 text-blue-700',
  FAILED: 'bg-red-50 text-red-700',
  PENDING: 'bg-slate-100 text-slate-600',
  RETRYING: 'bg-amber-50 text-amber-700',
  PAUSED: 'bg-slate-100 text-slate-600',
  CANCELLED: 'bg-slate-100 text-slate-500',
};

function DashboardContent() {
  const [stats, setStats] = useState(null);
  const [billing, setBilling] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/workflows/dashboard'), api.get('/billing/me')])
      .then(([dash, bill]) => {
        setStats(dash.data.data);
        setBilling(bill.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <AppShell title="Dashboard">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-slate-500">Operator overview of workflows, executions, and AI spend</p>
        <Link href="/workflows/builder" className="btn-primary">
          <PlusCircle size={16} /> New Workflow
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3">
          <MetricGrid stats={stats} usage={billing?.usage} loading={loading} />

          <div className="card mt-6 p-5">
            <h3 className="mb-4 text-sm font-semibold">Recent Executions</h3>
            <div className="space-y-2">
              {stats?.recentExecutions?.length ? (
                stats.recentExecutions.map((ex) => (
                  <Link
                    key={ex._id}
                    href={`/executions/${ex._id}`}
                    className="flex items-center justify-between rounded-lg border border-slate-100 p-3 text-sm hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
                  >
                    <span className="font-medium">{ex.workflowId?.name || 'Workflow'}</span>
                    <span className={`badge ${STATUS_COLOR[ex.status] || 'bg-slate-100 text-slate-600'}`}>{ex.status}</span>
                  </Link>
                ))
              ) : (
                <p className="text-sm text-slate-400">No executions yet — run a workflow to see it here.</p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <UsageMeter billing={billing} />
        </div>
      </div>
    </AppShell>
  );
}

export default function Dashboard() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}

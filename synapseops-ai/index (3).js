import { useEffect, useState } from 'react';
import Link from 'next/link';
import AppShell from '../../components/AppShell/AppShell';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import api from '../../services/api';

const STATUS_COLOR = {
  COMPLETED: 'bg-emerald-50 text-emerald-700',
  RUNNING: 'bg-blue-50 text-blue-700',
  FAILED: 'bg-red-50 text-red-700',
  PENDING: 'bg-slate-100 text-slate-600',
  RETRYING: 'bg-amber-50 text-amber-700',
  PAUSED: 'bg-slate-100 text-slate-600',
  CANCELLED: 'bg-slate-100 text-slate-500',
};

function ExecutionsContent() {
  const [executions, setExecutions] = useState([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  useEffect(() => {
    api.get('/executions', { params: { status: statusFilter || undefined, page, limit } }).then(({ data }) => {
      setExecutions(data.data);
      setTotal(data.meta?.total || 0);
    });
  }, [statusFilter, page]);

  return (
    <AppShell title="Executions">
      <div className="mb-4 flex items-center gap-2">
        <select className="input max-w-[10rem]" value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {Object.keys(STATUS_COLOR).map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-400 dark:bg-slate-800">
            <tr>
              <th className="px-4 py-3">Workflow</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Started</th>
            </tr>
          </thead>
          <tbody>
            {executions.map((ex) => (
              <tr key={ex._id} className="border-t border-slate-100 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800">
                <td className="px-4 py-3">
                  <Link href={`/executions/${ex._id}`} className="font-medium hover:text-brand-600">{ex.workflowId?.name || 'Workflow'}</Link>
                </td>
                <td className="px-4 py-3"><span className={`badge ${STATUS_COLOR[ex.status]}`}>{ex.status}</span></td>
                <td className="px-4 py-3">{ex.duration ? `${(ex.duration / 1000).toFixed(1)}s` : '—'}</td>
                <td className="px-4 py-3 text-slate-500">{ex.startTime ? new Date(ex.startTime).toLocaleString() : '—'}</td>
              </tr>
            ))}
            {executions.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-400">No executions found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button className="btn-secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Previous</button>
        <button className="btn-secondary" disabled={page * limit >= total} onClick={() => setPage((p) => p + 1)}>Next</button>
      </div>
    </AppShell>
  );
}

export default function ExecutionsIndex() {
  return (
    <ProtectedRoute>
      <ExecutionsContent />
    </ProtectedRoute>
  );
}

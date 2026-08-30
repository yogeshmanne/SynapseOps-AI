import { useEffect, useState } from 'react';
import Link from 'next/link';
import { PlusCircle, Trash2, Copy, Play } from 'lucide-react';
import AppShell from '../../components/AppShell/AppShell';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import { useWorkflowStore } from '../../store/workflowStore';

function WorkflowsContent() {
  const { workflows, fetchWorkflows, deleteWorkflow, isLoading } = useWorkflowStore();
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchWorkflows({ search });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  return (
    <AppShell title="Workflows">
      <div className="mb-6 flex items-center justify-between gap-3">
        <input
          placeholder="Search workflows…"
          className="input max-w-xs"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex gap-2">
          <Link href="/workflows/builder" className="btn-primary"><PlusCircle size={16} /> Generate from prompt</Link>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => <div key={i} className="skeleton h-32" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {workflows.map((wf) => (
            <div key={wf._id} className="card p-4">
              <div className="mb-2 flex items-center justify-between">
                <Link href={`/workflows/${wf._id}`} className="font-semibold hover:text-brand-600">{wf.name}</Link>
                <span className="badge bg-slate-100 text-slate-600 capitalize dark:bg-slate-800">{wf.status}</span>
              </div>
              <p className="mb-3 line-clamp-2 text-sm text-slate-500">{wf.description || 'No description'}</p>
              <div className="flex gap-2 text-slate-500">
                <Link href={`/workflows/${wf._id}`} className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"><Play size={16} /></Link>
                <button onClick={() => deleteWorkflow(wf._id)} className="rounded p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
          {workflows.length === 0 && <p className="text-sm text-slate-400">No workflows yet. Generate one from a prompt.</p>}
        </div>
      )}
    </AppShell>
  );
}

export default function WorkflowsIndex() {
  return (
    <ProtectedRoute>
      <WorkflowsContent />
    </ProtectedRoute>
  );
}

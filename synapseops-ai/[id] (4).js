import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Pause, Play, XCircle } from 'lucide-react';
import AppShell from '../../components/AppShell/AppShell';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import ExecutionTimeline from '../../components/ExecutionTimeline/ExecutionTimeline';
import api from '../../services/api';

function ExecutionDetailContent() {
  const router = useRouter();
  const { id } = router.query;
  const [execution, setExecution] = useState(null);
  const [logs, setLogs] = useState([]);

  const load = async () => {
    if (!id) return;
    const [exRes, logRes] = await Promise.all([api.get(`/executions/${id}`), api.get(`/executions/${id}/timeline`)]);
    setExecution(exRes.data.data);
    setLogs(logRes.data.data);
  };

  useEffect(() => { load(); }, [id]); // eslint-disable-line react-hooks/exhaustive-deps

  const act = async (action) => {
    await api.post(`/executions/${id}/${action}`);
    load();
  };

  if (!execution) return <AppShell title="Execution"><div className="skeleton h-64" /></AppShell>;

  return (
    <AppShell title={`Execution · ${execution.workflowId?.name || ''}`}>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-400">{execution.status}</span>
          <span className="ml-2 text-sm text-slate-500">
            {execution.langGraph === 'available' ? 'LangGraph orchestration active' : 'LangGraph not installed (built-in orchestrator active)'}
          </span>
        </div>
        <div className="flex gap-2">
          {execution.status === 'RUNNING' && <button onClick={() => act('pause')} className="btn-secondary"><Pause size={16} /> Pause</button>}
          {execution.status === 'PAUSED' && <button onClick={() => act('resume')} className="btn-secondary"><Play size={16} /> Resume</button>}
          {!['COMPLETED', 'FAILED', 'CANCELLED'].includes(execution.status) && (
            <button onClick={() => act('cancel')} className="btn-secondary text-red-500"><XCircle size={16} /> Cancel</button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ExecutionTimeline executionId={id} initialLogs={logs} />
        </div>
        <div className="card p-4 text-sm">
          <h3 className="mb-3 font-semibold">Details</h3>
          <dl className="space-y-2">
            <div className="flex justify-between"><dt className="text-slate-500">Retry count</dt><dd>{execution.retryCount}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Duration</dt><dd>{execution.duration ? `${(execution.duration / 1000).toFixed(1)}s` : '—'}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">Current node</dt><dd>{execution.currentNode || '—'}</dd></div>
          </dl>
          {execution.error && (
            <div className="mt-4 rounded-lg bg-red-50 p-3 text-red-700 dark:bg-red-950 dark:text-red-300">
              {execution.error.message}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}

export default function ExecutionDetail() {
  return (
    <ProtectedRoute>
      <ExecutionDetailContent />
    </ProtectedRoute>
  );
}

import { useEffect, useState } from 'react';
import { Brain, Cog, ShieldCheck, LifeBuoy, Radio } from 'lucide-react';
import { subscribeToExecution } from '../../services/socket';

const AGENT_META = {
  planner: { icon: Brain, className: 'bg-agent-planner/10 text-agent-planner' },
  execution: { icon: Cog, className: 'bg-agent-execution/10 text-agent-execution' },
  validation: { icon: ShieldCheck, className: 'bg-agent-validation/10 text-agent-validation' },
  recovery: { icon: LifeBuoy, className: 'bg-agent-recovery/10 text-agent-recovery' },
  monitoring: { icon: Radio, className: 'bg-agent-monitoring/10 text-agent-monitoring' },
};

const LEVEL_DOT = { info: 'bg-slate-400', warning: 'bg-amber-500', error: 'bg-red-500', success: 'bg-emerald-500' };

/** Live agent timeline: color-coded badges per agent, streamed via Socket.IO and seeded from history. */
export default function ExecutionTimeline({ executionId, initialLogs = [] }) {
  const [logs, setLogs] = useState(initialLogs);

  useEffect(() => {
    setLogs(initialLogs);
  }, [initialLogs]);

  useEffect(() => {
    if (!executionId) return undefined;
    return subscribeToExecution(executionId, (event) => setLogs((prev) => [...prev, event]));
  }, [executionId]);

  return (
    <div className="card max-h-[32rem] overflow-y-auto p-4">
      <h3 className="mb-3 text-sm font-semibold">Agent Timeline</h3>
      <ol className="space-y-3">
        {logs.map((log, i) => {
          const meta = AGENT_META[log.agent] || AGENT_META.monitoring;
          const Icon = meta.icon;
          return (
            <li key={log.id || log._id || i} className="flex gap-3">
              <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${meta.className}`}>
                <Icon size={14} />
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${LEVEL_DOT[log.level] || LEVEL_DOT.info}`} />
                  <span className="text-xs font-semibold capitalize">{log.agent}</span>
                  <span className="text-[11px] text-slate-400">
                    {log.createdAt ? new Date(log.createdAt).toLocaleTimeString() : ''}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{log.message}</p>
              </div>
            </li>
          );
        })}
        {logs.length === 0 && <p className="text-sm text-slate-400">No events yet.</p>}
      </ol>
    </div>
  );
}

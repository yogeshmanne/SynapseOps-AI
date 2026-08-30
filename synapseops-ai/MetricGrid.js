import { Workflow, Activity, TrendingUp, DollarSign } from 'lucide-react';

function Metric({ icon: Icon, label, value, accent }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-slate-500">{label}</span>
        <Icon size={18} className={accent} />
      </div>
      <p className="mt-2 text-2xl font-bold">{value}</p>
    </div>
  );
}

/** Operator console stat row: workflows, executions, success rate, and AI spend (usage-governance feature). */
export default function MetricGrid({ stats, usage, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="skeleton h-24" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Metric icon={Workflow} label="Active Workflows" value={stats?.activeWorkflows ?? 0} accent="text-brand-500" />
      <Metric icon={Activity} label="Running Executions" value={stats?.runningExecutions ?? 0} accent="text-agent-execution" />
      <Metric icon={TrendingUp} label="Success Rate" value={`${stats?.successRate ?? 100}%`} accent="text-agent-validation" />
      <Metric
        icon={DollarSign}
        label="AI Spend (30d)"
        value={`$${(usage?.totals?.totalCost ?? 0).toFixed(2)}`}
        accent="text-agent-recovery"
      />
    </div>
  );
}

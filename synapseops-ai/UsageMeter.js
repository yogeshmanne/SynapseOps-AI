import Link from 'next/link';
import { Gauge } from 'lucide-react';

/**
 * Feature: AI Cost & Token Governance.
 * Shows executions-used-vs-plan-quota and AI token spend, with a direct
 * upgrade path — the visual bridge between usage and monetization.
 */
export default function UsageMeter({ billing }) {
  if (!billing) return <div className="skeleton h-32" />;

  const { plan, limits, executionsUsedThisPeriod, usage } = billing;
  const quota = limits?.executionsPerMonth === Infinity ? null : limits?.executionsPerMonth;
  const pct = quota ? Math.min(100, Math.round((executionsUsedThisPeriod / quota) * 100)) : 0;

  return (
    <div className="card p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Gauge size={18} className="text-brand-500" />
          <h3 className="text-sm font-semibold">Usage this period</h3>
        </div>
        <span className="badge bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-400 capitalize">{plan} plan</span>
      </div>

      <div className="mb-4">
        <div className="mb-1 flex justify-between text-xs text-slate-500">
          <span>Executions</span>
          <span>{executionsUsedThisPeriod} / {quota ?? '∞'}</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full rounded-full ${pct > 90 ? 'bg-red-500' : pct > 70 ? 'bg-amber-500' : 'bg-brand-500'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="mb-4 flex justify-between text-xs text-slate-500">
        <span>Estimated AI spend (30d)</span>
        <span className="font-medium text-slate-700 dark:text-slate-300">${(usage?.totals?.totalCost ?? 0).toFixed(2)}</span>
      </div>

      {plan === 'free' && (
        <Link href="/billing" className="btn-primary w-full text-xs">
          Upgrade for higher limits
        </Link>
      )}
    </div>
  );
}

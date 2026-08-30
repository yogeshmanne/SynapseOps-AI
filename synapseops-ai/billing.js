import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import AppShell from '../components/AppShell/AppShell';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';
import UsageMeter from '../components/UsageMeter/UsageMeter';
import api from '../services/api';

const FEATURES = {
  free: ['100 executions / month', '1 seat', 'Community integrations'],
  pro: ['5,000 executions / month', '5 seats', 'Publish to Marketplace', 'Priority AI generation'],
  enterprise: ['Unlimited executions', 'Unlimited seats', 'Marketplace + premium templates', 'Dedicated support'],
};

function BillingContent() {
  const [plans, setPlans] = useState([]);
  const [billing, setBilling] = useState(null);
  const [notice, setNotice] = useState('');

  const load = () => {
    Promise.all([api.get('/billing/plans'), api.get('/billing/me')]).then(([p, m]) => {
      setPlans(p.data.data);
      setBilling(m.data.data);
    });
  };

  useEffect(() => { load(); }, []);

  const upgrade = async (planId) => {
    setNotice('');
    try {
      const { data } = await api.post('/billing/checkout-session', { planId });
      window.location.href = data.data.url;
    } catch (err) {
      setNotice(err.response?.data?.error?.message || 'Checkout is not available right now.');
    }
  };

  const manage = async () => {
    setNotice('');
    try {
      const { data } = await api.post('/billing/portal-session');
      window.location.href = data.data.url;
    } catch (err) {
      setNotice(err.response?.data?.error?.message || 'Billing portal is not available right now.');
    }
  };

  return (
    <AppShell title="Billing & Plans">
      {notice && <div className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-700 dark:bg-amber-950 dark:text-amber-300">{notice}</div>}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="lg:col-span-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {plans.map((plan) => {
            const isCurrent = billing?.plan === plan.id;
            return (
              <div key={plan.id} className={`card p-5 ${isCurrent ? 'ring-2 ring-brand-500' : ''}`}>
                <h3 className="text-lg font-bold capitalize">{plan.label}</h3>
                <p className="mt-1 text-2xl font-extrabold">
                  {plan.id === 'free' ? '$0' : plan.id === 'pro' ? '$29' : 'Custom'}
                  <span className="text-sm font-normal text-slate-400">{plan.id !== 'enterprise' ? '/mo' : ''}</span>
                </p>
                <ul className="my-4 space-y-2 text-sm">
                  {FEATURES[plan.id].map((f) => (
                    <li key={f} className="flex items-center gap-2"><Check size={14} className="text-emerald-500" /> {f}</li>
                  ))}
                </ul>
                {isCurrent ? (
                  <button className="btn-secondary w-full" disabled>Current plan</button>
                ) : (
                  <button className="btn-primary w-full" onClick={() => upgrade(plan.id)}>
                    {plan.id === 'free' ? 'Downgrade' : 'Upgrade'}
                  </button>
                )}
              </div>
            );
          })}
          <div className="sm:col-span-3">
            <button onClick={manage} className="btn-secondary">Manage billing / invoices</button>
          </div>
        </div>
        <div className="lg:col-span-1"><UsageMeter billing={billing} /></div>
      </div>
    </AppShell>
  );
}

export default function Billing() {
  return (
    <ProtectedRoute>
      <BillingContent />
    </ProtectedRoute>
  );
}

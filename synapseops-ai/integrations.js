import { useEffect, useState } from 'react';
import { Mail, MessageSquare, Hash, Table2, RefreshCw } from 'lucide-react';
import AppShell from '../components/AppShell/AppShell';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';
import api from '../services/api';

const PROVIDERS = [
  { id: 'gmail', label: 'Gmail', icon: Mail, color: 'text-red-500' },
  { id: 'slack', label: 'Slack', icon: MessageSquare, color: 'text-purple-500' },
  { id: 'discord', label: 'Discord', icon: Hash, color: 'text-indigo-500' },
  { id: 'google-sheets', label: 'Google Sheets', icon: Table2, color: 'text-green-600' },
];

function IntegrationsContent() {
  const [statuses, setStatuses] = useState({});

  const load = () => {
    api.get('/integrations/status').then(({ data }) => {
      const map = Object.fromEntries(data.data.map((s) => [s.provider, s]));
      setStatuses(map);
    });
  };

  useEffect(() => { load(); }, []);

  const connect = (provider) => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/integrations/oauth/${provider}/start`;
  };

  const disconnect = async (provider) => {
    await api.delete(`/integrations/${provider}`);
    load();
  };

  return (
    <AppShell title="Integrations">
      <p className="mb-6 text-sm text-slate-500">
        Connect third-party tools over OAuth. Tokens are encrypted at rest and never shown in plaintext.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {PROVIDERS.map(({ id, label, icon: Icon, color }) => {
          const s = statuses[id];
          const connected = s?.status === 'OK';
          const expired = s?.status === 'AUTH_EXPIRED';
          return (
            <div key={id} className="card flex items-center justify-between p-5">
              <div className="flex items-center gap-3">
                <Icon size={22} className={color} />
                <div>
                  <p className="font-medium">{label}</p>
                  <p className={`text-xs ${connected ? 'text-emerald-600' : expired ? 'text-amber-600' : 'text-slate-400'}`}>
                    {connected ? 'Connected' : expired ? 'Auth expired — reconnect' : 'Not connected'}
                  </p>
                </div>
              </div>
              {connected ? (
                <button onClick={() => disconnect(id)} className="btn-secondary text-xs">Disconnect</button>
              ) : (
                <button onClick={() => connect(id)} className="btn-primary text-xs">
                  {expired && <RefreshCw size={14} />} {expired ? 'Reconnect' : 'Connect'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}

export default function Integrations() {
  return (
    <ProtectedRoute>
      <IntegrationsContent />
    </ProtectedRoute>
  );
}

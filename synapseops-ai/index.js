import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, Download } from 'lucide-react';
import AppShell from '../../components/AppShell/AppShell';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import api from '../../services/api';

const CATEGORIES = ['', 'sales', 'support', 'marketing', 'finance', 'devops', 'productivity', 'other'];

function MarketplaceContent() {
  const [templates, setTemplates] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [installing, setInstalling] = useState(null);

  useEffect(() => {
    api.get('/marketplace', { params: { category: category || undefined, search: search || undefined } })
      .then(({ data }) => setTemplates(data.data));
  }, [category, search]);

  const install = async (id) => {
    setInstalling(id);
    try {
      await api.post(`/marketplace/${id}/install`);
      alert('Installed! Find it under Workflows.');
    } catch (err) {
      alert(err.response?.data?.error?.message || 'Install failed');
    } finally {
      setInstalling(null);
    }
  };

  return (
    <AppShell title="Marketplace">
      <p className="mb-6 text-sm text-slate-500">
        Install community-published workflow templates with one click, or publish your own from any workflow&apos;s editor.
      </p>

      <div className="mb-4 flex gap-2">
        <input className="input max-w-xs" placeholder="Search templates…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input max-w-[10rem]" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c ? c[0].toUpperCase() + c.slice(1) : 'All categories'}</option>)}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {templates.map((t) => (
          <div key={t._id} className="card p-4">
            <div className="mb-2 flex items-start justify-between">
              <Link href={`/marketplace/${t._id}`} className="font-semibold hover:text-brand-600">{t.title}</Link>
              {t.isPremium && <span className="badge bg-amber-50 text-amber-700">${t.priceUsd}</span>}
            </div>
            <p className="mb-3 line-clamp-2 text-sm text-slate-500">{t.description}</p>
            <div className="mb-3 flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1"><Star size={12} /> {t.rating || 'New'}</span>
              <span className="flex items-center gap-1"><Download size={12} /> {t.installs} installs</span>
              <span>by {t.authorName}</span>
            </div>
            <button onClick={() => install(t._id)} disabled={installing === t._id} className="btn-primary w-full text-xs">
              {installing === t._id ? 'Installing…' : 'Install'}
            </button>
          </div>
        ))}
        {templates.length === 0 && <p className="text-sm text-slate-400">No templates match your filters yet.</p>}
      </div>
    </AppShell>
  );
}

export default function Marketplace() {
  return (
    <ProtectedRoute>
      <MarketplaceContent />
    </ProtectedRoute>
  );
}

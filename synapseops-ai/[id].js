import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Star, Download } from 'lucide-react';
import AppShell from '../../components/AppShell/AppShell';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import WorkflowCanvas from '../../components/WorkflowCanvas/WorkflowCanvas';
import api from '../../services/api';

function TemplateDetailContent() {
  const router = useRouter();
  const { id } = router.query;
  const [template, setTemplate] = useState(null);

  useEffect(() => {
    if (id) api.get(`/marketplace/${id}`).then(({ data }) => setTemplate(data.data));
  }, [id]);

  const install = async () => {
    await api.post(`/marketplace/${id}/install`);
    router.push('/workflows');
  };

  const rate = async (score) => {
    const { data } = await api.post(`/marketplace/${id}/rate`, { score });
    setTemplate(data.data);
  };

  if (!template) return <AppShell title="Template"><div className="skeleton h-64" /></AppShell>;

  return (
    <AppShell title={template.title}>
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="flex items-center gap-1"><Star size={14} /> {template.rating || 'New'}</span>
          <span className="flex items-center gap-1"><Download size={14} /> {template.installs} installs</span>
          <span>by {template.authorName}</span>
        </div>
        <button onClick={install} className="btn-primary">Install this template</button>
      </div>

      <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">{template.description}</p>

      <div className="h-96">
        <WorkflowCanvas nodes={template.workflowSnapshot?.nodes || []} edges={template.workflowSnapshot?.edges || []} />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="text-sm text-slate-500">Rate this template:</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} onClick={() => rate(n)} className="text-amber-400 hover:scale-110"><Star size={18} /></button>
        ))}
      </div>
    </AppShell>
  );
}

export default function TemplateDetail() {
  return (
    <ProtectedRoute>
      <TemplateDetailContent />
    </ProtectedRoute>
  );
}

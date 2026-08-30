import { useState } from 'react';
import { useRouter } from 'next/router';
import { Sparkles, Loader2 } from 'lucide-react';
import AppShell from '../../components/AppShell/AppShell';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import WorkflowCanvas from '../../components/WorkflowCanvas/WorkflowCanvas';
import { useWorkflowStore } from '../../store/workflowStore';

function BuilderContent() {
  const router = useRouter();
  const { generateWorkflow } = useWorkflowStore();
  const [prompt, setPrompt] = useState('');
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [provider, setProvider] = useState(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const result = await generateWorkflow(prompt);
      setPreview(result.workflow);
      setProvider(result.provider);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppShell title="Prompt-to-Workflow Builder">
      <div className="mb-4 card p-4">
        <label className="mb-2 block text-sm font-medium">Describe the automation in plain English</label>
        <div className="flex gap-2">
          <input
            className="input"
            placeholder='e.g. "When an invoice email arrives, extract the fields and log them to Google Sheets, then notify #finance on Slack"'
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button onClick={handleGenerate} disabled={loading} className="btn-primary shrink-0">
            {loading ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
            Generate
          </button>
        </div>
        {provider && (
          <p className="mt-2 text-xs text-slate-400">
            Generated via <span className="font-medium capitalize">{provider}</span>
            {provider === 'deterministic' && ' (no AI provider key configured — rule-based fallback used)'}
          </p>
        )}
      </div>

      <div className="h-[28rem]">
        <WorkflowCanvas nodes={preview?.nodes || []} edges={preview?.edges || []} />
      </div>

      {preview && (
        <div className="mt-4 flex justify-end">
          <button onClick={() => router.push(`/workflows/${preview._id}`)} className="btn-primary">
            Open in full editor
          </button>
        </div>
      )}
    </AppShell>
  );
}

export default function Builder() {
  return (
    <ProtectedRoute>
      <BuilderContent />
    </ProtectedRoute>
  );
}

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Save, PlayCircle, Store } from 'lucide-react';
import AppShell from '../../components/AppShell/AppShell';
import ProtectedRoute from '../../components/ProtectedRoute/ProtectedRoute';
import NodePalette, { PALETTE_ITEMS } from '../../components/NodePalette/NodePalette';
import NodeConfigPanel from '../../components/NodeConfigPanel/NodeConfigPanel';
import WorkflowCanvas from '../../components/WorkflowCanvas/WorkflowCanvas';
import { useWorkflowStore } from '../../store/workflowStore';
import api from '../../services/api';

function WorkflowEditorContent() {
  const router = useRouter();
  const { id } = router.query;
  const { currentWorkflow, nodes, edges, fetchWorkflow, setNodes, setEdges, saveCurrentWorkflow, executeWorkflow } = useWorkflowStore();
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (id) fetchWorkflow(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleDropNode = (item) => {
    const newNode = {
      id: `${item.type}-${Date.now()}`,
      type: item.type,
      provider: item.provider,
      label: item.label,
      position: item.position,
      config: {},
    };
    setNodes([...nodes, newNode]);
  };

  const handleNodeChange = (nodeId, patch) => {
    setNodes(nodes.map((n) => (n.id === nodeId ? { ...n, ...patch } : n)));
  };

  const handleFlowNodesChange = (flowNodes) => {
    setNodes(flowNodes.map((fn) => {
      const original = nodes.find((n) => n.id === fn.id) || {};
      return { ...original, id: fn.id, position: fn.position, label: fn.data?.label, type: fn.data?.type, provider: fn.data?.provider, config: fn.data?.config };
    }));
  };

  const handleFlowEdgesChange = (flowEdges) => {
    setEdges(flowEdges.map((fe) => ({ id: fe.id, source: fe.source, target: fe.target, animated: true })));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveCurrentWorkflow();
    } finally {
      setSaving(false);
    }
  };

  const handleExecute = async () => {
    const execution = await executeWorkflow(id);
    router.push(`/executions/${execution._id}`);
  };

  const handlePublish = async () => {
    await api.post('/marketplace', { workflowId: id, title: currentWorkflow?.name, isPremium: false });
    alert('Published to the marketplace!');
  };

  const selectedNode = selected ? { ...selected, data: { ...selected.data, config: nodes.find((n) => n.id === selected.id)?.config } } : null;

  return (
    <AppShell title={currentWorkflow?.name || 'Workflow Editor'}>
      <div className="mb-4 flex justify-end gap-2">
        <button onClick={handlePublish} className="btn-secondary"><Store size={16} /> Publish to Marketplace</button>
        <button onClick={handleSave} disabled={saving} className="btn-secondary"><Save size={16} /> {saving ? 'Saving…' : 'Save'}</button>
        <button onClick={handleExecute} className="btn-primary"><PlayCircle size={16} /> Execute</button>
      </div>

      <div className="flex h-[32rem] gap-4">
        <NodePalette items={PALETTE_ITEMS} />
        <WorkflowCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={handleFlowNodesChange}
          onEdgesChange={handleFlowEdgesChange}
          onSelectNode={setSelected}
          onDropNode={handleDropNode}
        />
        <NodeConfigPanel node={selectedNode} onChange={handleNodeChange} onClose={() => setSelected(null)} />
      </div>
    </AppShell>
  );
}

export default function WorkflowEditor() {
  return (
    <ProtectedRoute>
      <WorkflowEditorContent />
    </ProtectedRoute>
  );
}

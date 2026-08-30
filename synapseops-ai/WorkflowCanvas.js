import { useCallback, useRef } from 'react';
import {
  ReactFlow, Background, Controls, MiniMap, addEdge, applyNodeChanges, applyEdgeChanges, ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

const AGENT_COLORS = {
  trigger: '#64748b',
  action: '#3b82f6',
  ai: '#8b5cf6',
  logic: '#f59e0b',
};

function toFlowNode(n) {
  return {
    id: n.id,
    position: n.position || { x: 0, y: 0 },
    data: { label: n.label, type: n.type, provider: n.provider, config: n.config || {} },
    style: {
      borderRadius: 10,
      border: `2px solid ${AGENT_COLORS[n.type] || '#64748b'}`,
      padding: 10,
      background: 'white',
      fontSize: 12,
      fontWeight: 500,
    },
  };
}

function toFlowEdge(e) {
  return { id: e.id, source: e.source, target: e.target, animated: e.animated !== false, style: { stroke: '#94a3b8' } };
}

/** Drag-and-drop canvas: renders workflow nodes/edges and supports dropping palette items. */
export default function WorkflowCanvas({ nodes, edges, onNodesChange, onEdgesChange, onSelectNode, onDropNode }) {
  const wrapperRef = useRef(null);

  const flowNodes = (nodes || []).map(toFlowNode);
  const flowEdges = (edges || []).map(toFlowEdge);

  const handleNodesChange = useCallback(
    (changes) => onNodesChange?.(applyNodeChanges(changes, flowNodes)),
    [flowNodes, onNodesChange]
  );
  const handleEdgesChange = useCallback(
    (changes) => onEdgesChange?.(applyEdgeChanges(changes, flowEdges)),
    [flowEdges, onEdgesChange]
  );
  const handleConnect = useCallback(
    (connection) => onEdgesChange?.(addEdge({ ...connection, animated: true }, flowEdges)),
    [flowEdges, onEdgesChange]
  );

  const handleDrop = useCallback(
    (event) => {
      event.preventDefault();
      const raw = event.dataTransfer.getData('application/synapseops-node');
      if (!raw) return;
      const item = JSON.parse(raw);
      const bounds = wrapperRef.current.getBoundingClientRect();
      const position = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      onDropNode?.({ ...item, position });
    },
    [onDropNode]
  );

  return (
    <div ref={wrapperRef} className="card h-full w-full" onDrop={handleDrop} onDragOver={(e) => e.preventDefault()}>
      <ReactFlowProvider>
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          onNodesChange={handleNodesChange}
          onEdgesChange={handleEdgesChange}
          onConnect={handleConnect}
          onNodeClick={(_, node) => onSelectNode?.(node)}
          fitView
        >
          <Background gap={16} />
          <Controls />
          <MiniMap pannable zoomable />
        </ReactFlow>
      </ReactFlowProvider>
    </div>
  );
}

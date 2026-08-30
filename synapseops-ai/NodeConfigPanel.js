import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

/** Right-hand config panel for whichever node is currently selected on the canvas. */
export default function NodeConfigPanel({ node, onChange, onClose }) {
  const [config, setConfig] = useState(node?.data?.config || {});
  const [label, setLabel] = useState(node?.data?.label || '');

  useEffect(() => {
    setConfig(node?.data?.config || {});
    setLabel(node?.data?.label || '');
  }, [node?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!node) {
    return (
      <div className="card flex h-full w-80 shrink-0 items-center justify-center p-4 text-sm text-slate-400">
        Select a node to configure it
      </div>
    );
  }

  const setField = (key, value) => {
    const next = { ...config, [key]: value };
    setConfig(next);
    onChange?.(node.id, { label, config: next });
  };

  const fieldsFor = (provider) => {
    switch (provider) {
      case 'gmail':
        return [{ key: 'to', label: 'To' }, { key: 'subject', label: 'Subject' }, { key: 'body', label: 'Body' }];
      case 'slack':
      case 'discord':
        return [{ key: 'channel', label: 'Channel / ID' }, { key: 'message', label: 'Message' }];
      case 'google-sheets':
        return [{ key: 'spreadsheetId', label: 'Spreadsheet ID' }, { key: 'range', label: 'Range' }];
      default:
        return [{ key: 'instructions', label: 'Instructions' }];
    }
  };

  return (
    <div className="card flex h-full w-80 shrink-0 flex-col p-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold">Node Configuration</h3>
        <button onClick={onClose} className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800">
          <X size={16} />
        </button>
      </div>

      <label className="mb-1 text-xs font-medium text-slate-500">Label</label>
      <input
        className="input mb-4"
        value={label}
        onChange={(e) => {
          setLabel(e.target.value);
          onChange?.(node.id, { label: e.target.value, config });
        }}
      />

      {fieldsFor(node.data?.provider).map((f) => (
        <div key={f.key} className="mb-3">
          <label className="mb-1 block text-xs font-medium text-slate-500">{f.label}</label>
          <input className="input" value={config[f.key] || ''} onChange={(e) => setField(f.key, e.target.value)} />
        </div>
      ))}

      <div className="mt-auto rounded-lg bg-slate-50 p-3 text-xs text-slate-500 dark:bg-slate-800">
        Node type: <span className="font-medium">{node.data?.type}</span>
        {node.data?.provider && node.data.provider !== 'none' && (
          <>
            <br />Provider: <span className="font-medium">{node.data.provider}</span>
          </>
        )}
      </div>
    </div>
  );
}

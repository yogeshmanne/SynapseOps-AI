import { Zap, Mail, MessageSquare, Hash, Table2, Sparkles, GitBranch } from 'lucide-react';

export const PALETTE_ITEMS = [
  { type: 'trigger', provider: null, label: 'Trigger', icon: Zap, color: 'text-slate-500' },
  { type: 'action', provider: 'gmail', label: 'Gmail: Send Mail', icon: Mail, color: 'text-red-500' },
  { type: 'action', provider: 'slack', label: 'Slack: Post Message', icon: MessageSquare, color: 'text-purple-500' },
  { type: 'action', provider: 'discord', label: 'Discord: Post Message', icon: Hash, color: 'text-indigo-500' },
  { type: 'action', provider: 'google-sheets', label: 'Sheets: Append Row', icon: Table2, color: 'text-green-600' },
  { type: 'ai', provider: 'openrouter', label: 'AI Step', icon: Sparkles, color: 'text-brand-500' },
  { type: 'logic', provider: null, label: 'Condition', icon: GitBranch, color: 'text-amber-500' },
];

/** Draggable node palette — drag onto WorkflowCanvas to create a node. */
export default function NodePalette() {
  const onDragStart = (event, item) => {
    event.dataTransfer.setData('application/synapseops-node', JSON.stringify(item));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="card flex h-full w-64 shrink-0 flex-col gap-2 p-3">
      <h3 className="px-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Node Palette</h3>
      {PALETTE_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            draggable
            onDragStart={(e) => onDragStart(e, item)}
            className="flex cursor-grab items-center gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-sm active:cursor-grabbing dark:border-slate-800 dark:bg-slate-900"
          >
            <Icon size={16} className={item.color} />
            {item.label}
          </div>
        );
      })}
    </div>
  );
}

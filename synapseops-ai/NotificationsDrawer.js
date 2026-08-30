import { X, Bell, CheckCircle2, AlertTriangle, CreditCard, Gauge } from 'lucide-react';

const ICONS = {
  execution_success: CheckCircle2,
  execution_failed: AlertTriangle,
  escalation: AlertTriangle,
  billing: CreditCard,
  usage_budget: Gauge,
  system: Bell,
};

export default function NotificationsDrawer({ open, onClose, notifications, onMarkRead }) {
  return (
    <div
      className={`fixed inset-0 z-50 transition ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-sm bg-white shadow-xl transition-transform dark:bg-slate-900 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 p-4 dark:border-slate-800">
          <h2 className="text-sm font-semibold">Notifications</h2>
          <button onClick={onClose} className="rounded p-1 hover:bg-slate-100 dark:hover:bg-slate-800">
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[calc(100%-56px)] overflow-y-auto p-2">
          {(!notifications || notifications.length === 0) && (
            <p className="p-4 text-sm text-slate-500">You&apos;re all caught up.</p>
          )}
          {notifications?.map((n) => {
            const Icon = ICONS[n.type] || Bell;
            return (
              <button
                key={n._id}
                onClick={() => onMarkRead?.(n._id)}
                className={`mb-1 flex w-full items-start gap-3 rounded-lg p-3 text-left text-sm hover:bg-slate-50 dark:hover:bg-slate-800 ${
                  n.isRead ? 'opacity-60' : ''
                }`}
              >
                <Icon size={18} className="mt-0.5 shrink-0 text-brand-500" />
                <span>
                  <span className="block font-medium">{n.title}</span>
                  <span className="block text-slate-500">{n.message}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

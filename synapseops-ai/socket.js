import { io } from 'socket.io-client';

let socket = null;

/** Lazily creates a single shared Socket.IO connection, authenticated with the current JWT. */
export function getSocket() {
  if (socket) return socket;
  if (typeof window === 'undefined') return null;

  let token = null;
  const raw = localStorage.getItem('synapseops-auth');
  if (raw) {
    try {
      token = JSON.parse(raw)?.state?.token || null;
    } catch {
      token = null;
    }
  }

  socket = io(process.env.NEXT_PUBLIC_API_URL, {
    auth: { token },
    transports: ['websocket', 'polling'],
    autoConnect: true,
  });

  return socket;
}

export function subscribeToExecution(executionId, onEvent) {
  const s = getSocket();
  if (!s) return () => {};
  s.emit('subscribe:execution', executionId);
  s.on('execution:event', onEvent);
  return () => {
    s.emit('unsubscribe:execution', executionId);
    s.off('execution:event', onEvent);
  };
}

export function subscribeToNotifications(onNotification) {
  const s = getSocket();
  if (!s) return () => {};
  s.on('notification:new', onNotification);
  return () => s.off('notification:new', onNotification);
}

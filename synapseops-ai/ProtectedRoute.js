import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useAuthStore } from '../../store/authStore';

/** Wraps any authenticated page; redirects to /login when there's no session. */
export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { isAuthenticated, token, fetchMe } = useAuthStore();

  useEffect(() => {
    if (token) fetchMe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!token) router.replace('/login');
  }, [token, router]);

  if (!token) return null;
  if (!isAuthenticated) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="skeleton h-8 w-40" />
      </div>
    );
  }

  return children;
}

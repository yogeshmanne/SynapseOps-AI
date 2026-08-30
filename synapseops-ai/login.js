import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const router = useRouter();
  const { login, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(form.email, form.password);
    if (result.ok) router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="card w-full max-w-sm p-8">
        <div className="mb-6 flex items-center justify-center gap-2">
          <Sparkles className="text-brand-500" size={22} />
          <span className="text-lg font-bold">SynapseOps</span>
        </div>
        <h1 className="mb-1 text-center text-xl font-semibold">Welcome back</h1>
        <p className="mb-6 text-center text-sm text-slate-500">Log in to your operator console</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Email</label>
            <input
              type="email" required className="input" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Password</label>
            <input
              type="password" required className="input" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button type="submit" disabled={isLoading} className="btn-primary w-full">
            {isLoading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          No account yet?{' '}
          <Link href="/register" className="font-medium text-brand-600">Create one</Link>
        </p>
      </div>
    </div>
  );
}

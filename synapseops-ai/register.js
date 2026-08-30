import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Register() {
  const router = useRouter();
  const { register, isLoading, error } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [localError, setLocalError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (form.password.length < 8) {
      setLocalError('Password must be at least 8 characters');
      return;
    }
    const result = await register(form.name, form.email, form.password);
    if (result.ok) router.push('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-950">
      <div className="card w-full max-w-sm p-8">
        <div className="mb-6 flex items-center justify-center gap-2">
          <Sparkles className="text-brand-500" size={22} />
          <span className="text-lg font-bold">SynapseOps</span>
        </div>
        <h1 className="mb-1 text-center text-xl font-semibold">Create your account</h1>
        <p className="mb-6 text-center text-sm text-slate-500">Free plan includes 100 executions / month</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Name</label>
            <input required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Email</label>
            <input type="email" required className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-500">Password</label>
            <input type="password" required className="input" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          {(localError || error) && <p className="text-sm text-red-500">{localError || error}</p>}
          <button type="submit" disabled={isLoading} className="btn-primary w-full">
            {isLoading ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-brand-600">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

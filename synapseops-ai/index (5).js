import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { Sparkles, Workflow, Zap, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';

/** Landing page: redirects authenticated users to /dashboard, else shows the marketing page. */
export default function Home() {
  const router = useRouter();
  const { token } = useAuthStore();

  useEffect(() => {
    if (token) router.replace('/dashboard');
  }, [token, router]);

  if (token) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 dark:text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <Sparkles className="text-brand-500" size={24} />
          <span className="text-xl font-bold">SynapseOps</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login" className="btn-secondary">Log in</Link>
          <Link href="/register" className="btn-primary">Get started<ArrowRight size={16} /></Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16 text-center">
        <span className="badge mb-4 bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-400">
          Multi-Agent Automation
        </span>
        <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Describe an automation. Watch a graph of AI agents build and run it.
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          SynapseOps turns plain English into an executable visual workflow, then runs it through a
          planner, executor, validator, recovery, and monitoring agent — with live status, real OAuth
          integrations, and a full audit trail.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/register" className="btn-primary text-base">Start building free</Link>
          <Link href="/login" className="btn-secondary text-base">I already have an account</Link>
        </div>

        <div className="mt-20 grid gap-6 text-left sm:grid-cols-3">
          <Feature icon={Workflow} title="Prompt to Workflow" desc="AI-generated node graphs on a drag-and-drop React Flow canvas." />
          <Feature icon={Zap} title="Agentic Execution" desc="Planner, executor, validator, recovery, and monitoring agents cooperate on every run." />
          <Feature icon={ShieldCheck} title="Real Integrations" desc="Gmail, Slack, Discord, and Google Sheets over encrypted OAuth." />
        </div>
      </main>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <div className="card p-6">
      <Icon className="mb-3 text-brand-500" size={22} />
      <h3 className="mb-1 font-semibold">{title}</h3>
      <p className="text-sm text-slate-500">{desc}</p>
    </div>
  );
}

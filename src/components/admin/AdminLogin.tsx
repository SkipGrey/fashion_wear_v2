import { useState } from 'react';
import { Lock, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

type Props = {
  onBack: () => void;
};

export default function AdminLogin({ onBack }: Props) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await signIn(email.trim(), password);
    if (error) setError('The email or password is incorrect. Please try again.');
    setLoading(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-6 pt-20">
      <div className="w-full max-w-md">
        <button
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft size={16} strokeWidth={1.5} />
          Back to store
        </button>
        <div className="reveal text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border bg-surface">
            <Lock size={20} strokeWidth={1.5} className="text-fg" />
          </div>
          <h1 className="mt-6 font-display text-3xl tracking-tightest">Admin Access</h1>
          <p className="mt-2 text-sm text-muted">Sign in to manage your store.</p>
        </div>

        <form onSubmit={onSubmit} className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8 reveal">
          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-subtle">Email</label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-bg px-3.5">
                <Mail size={16} strokeWidth={1.5} className="text-subtle" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-transparent py-3 text-sm placeholder:text-subtle focus:outline-none"
                  placeholder="admin@skipgreyfashion.example"
                  required
                />
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-subtle">Password</label>
              <div className="mt-2 flex items-center gap-2 rounded-xl border border-border bg-bg px-3.5">
                <Lock size={16} strokeWidth={1.5} className="text-subtle" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="flex-1 bg-transparent py-3 text-sm placeholder:text-subtle focus:outline-none"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-lg bg-red-500/10 px-4 py-2.5 text-sm text-red-500">{error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign in'}
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </form>
      </div>
    </div>
  );
}

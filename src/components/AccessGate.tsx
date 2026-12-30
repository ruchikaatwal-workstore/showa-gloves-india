import { useState } from 'react';
import { ArrowRight, Lock, ShieldAlert } from 'lucide-react';

interface AccessGateProps {
  onUnlock: () => void;
}

// SHA-256 hash of internal preview code "SHOWA-GLIDE-2026"
const EXPECTED_HASH = '4c07bb577456ba56426f7042887d0b6ba192fb45566a669c47841e679c11643a';

async function sha256Hex(text: string): Promise<string> {
  const bytes = new TextEncoder().encode(text.trim().toUpperCase());
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function AccessGate({ onUnlock }: AccessGateProps) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChecking(true);
    setError('');
    try {
      const hash = await sha256Hex(code);
      if (hash === EXPECTED_HASH) {
        sessionStorage.setItem('showa_india_preview_unlocked', '1');
        onUnlock();
      } else {
        setError('Invalid access code. Contact Glide Brands team for internal preview access.');
      }
    } catch {
      setError('Unable to verify access code in this browser.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B111E] text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[28px] bg-[#11192B] border border-white/10 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between gap-3">
          <div className="bg-white rounded-xl px-3 py-1.5">
            <img
              src="./images/showa-logo.png"
              alt="SHOWA Group"
              className="h-7 w-auto object-contain"
              width={110}
              height={28}
            />
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold text-slate-300">
            <Lock className="w-3 h-3 text-[#84BD00]" />
            Private Preview
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="text-xl font-extrabold tracking-tight">Internal Team Access Only</h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            This staging preview for Glide Brands × SHOWA® India is restricted from search engines, AI crawlers, and public indexing. Enter your team access code to continue.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <label className="block space-y-1.5 text-xs">
            <span className="font-bold text-slate-300">Team Access Code</span>
            <input
              type="password"
              required
              autoFocus
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter access code"
              className="w-full px-4 py-3 rounded-xl bg-[#0B111E] border border-white/15 focus:border-[#0066FF] focus:outline-none text-sm font-mono tracking-wider text-white"
            />
          </label>

          {error && (
            <div className="flex items-start gap-2 text-xs text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-xl p-3">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={checking}
            className="w-full py-3 px-4 rounded-full bg-[#0066FF] hover:bg-[#0052D4] disabled:opacity-60 text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            {checking ? 'Verifying…' : 'Unlock Preview'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

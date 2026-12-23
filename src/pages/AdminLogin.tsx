import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock, LogIn, LogOut, Mail, ShieldAlert } from 'lucide-react';
import { IMAGES } from '../data/images';
import { CMS_API_CONFIGURED, clearStoredSession, cmsLogin, getStoredSession } from '../lib/cms';

/**
 * CMS admin sign-in — built to the Figma design:
 * scenic Lourdes background, white card, circular portrait,
 * serif title, gold CMS ADMIN divider, navy Sign in button.
 * Standalone page: no site nav/footer. Token lives in this browser only.
 */
export default function AdminLogin() {
  const [session, setSession] = useState(() => getStoredSession());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await cmsLogin(email.trim(), password);
      setSession(getStoredSession());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed. Try again.');
    } finally {
      setBusy(false);
    }
  }

  function handleSignOut() {
    clearStoredSession();
    setSession(null);
    setPassword('');
  }

  return (
    <main id="main-content" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-maroon-deep px-4 py-16">
      {/* scenic background */}
      <img
        src={IMAGES['hero-lourdes-desktop']}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-white/35" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-maroon-deep/25" aria-hidden="true" />

      <Link
        to="/"
        className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-maroon-deep shadow-card backdrop-blur transition-colors hover:bg-white"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to website
      </Link>

      {/* card */}
      <div className="relative z-[1] w-full max-w-[480px] rounded-[28px] bg-white/95 pb-14 pt-24 shadow-soft backdrop-blur">
        {/* circular portrait — overlaps the card top */}
        <div className="absolute -top-16 left-1/2 h-32 w-32 -translate-x-1/2 overflow-hidden rounded-full shadow-soft ring-4 ring-[#C9A227]">
          <img
            src={IMAGES['hero-lourdes-desktop']}
            alt="Our Lady of Lourdes"
            className="absolute left-[-8%] top-[4%] w-[340%] max-w-none"
          />
        </div>

        <div className="px-7 sm:px-10">
          <h1 className="text-center font-serif text-[28px] font-bold leading-tight text-maroon-deep sm:text-[34px]">
            Lourde Matha Church
          </h1>
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="h-px w-8 shrink-0 bg-[#C9A227] sm:w-12" aria-hidden="true" />
            <p className="whitespace-nowrap font-display text-[10px] font-bold uppercase tracking-[0.28em] text-[#B08D1E] sm:text-[11px]">
              CMS Admin · Thalayanad
            </p>
            <span className="h-px w-8 shrink-0 bg-[#C9A227] sm:w-12" aria-hidden="true" />
          </div>

          {session ? (
            <div className="mt-10 text-center">
              <p className="text-[15px] text-charcoal/70">
                Signed in as <span className="font-semibold text-maroon-deep">{session.email}</span>
              </p>
              <p className="mt-2 text-sm text-charcoal/55">
                The CMS dashboard is not built yet — your session token is saved in this browser.
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-maroon-deep px-6 py-3 font-display text-[12px] font-bold uppercase tracking-[0.16em] text-maroon-deep transition-colors hover:bg-maroon-deep hover:text-ivory"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" /> Sign out
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-9">
              {!CMS_API_CONFIGURED && (
                <p className="mb-5 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-[13.5px] leading-relaxed text-amber-800">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  CMS backend not connected yet — sign-in will work once the backend team shares the API URL.
                </p>
              )}
              {error && (
                <p role="alert" className="mb-5 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] leading-relaxed text-red-800">
                  {error}
                </p>
              )}

              <label htmlFor="admin-email" className="flex items-center gap-2 text-[14px] font-semibold text-maroon-deep">
                <Mail className="h-4 w-4 text-charcoal/50" aria-hidden="true" /> Email
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lourdemath"
                className="mt-2 w-full rounded-xl border border-charcoal/20 bg-white px-4 py-3 text-[15px] text-charcoal outline-none transition-all placeholder:text-charcoal/35 focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/30"
              />

              <label htmlFor="admin-password" className="mt-5 flex items-center gap-2 text-[14px] font-semibold text-maroon-deep">
                <Lock className="h-4 w-4 text-charcoal/50" aria-hidden="true" /> Password
              </label>
              <div className="relative mt-2">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-charcoal/20 bg-white px-4 py-3 pr-12 text-[15px] text-charcoal outline-none transition-all placeholder:text-charcoal/35 focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-charcoal/50 transition-colors hover:text-maroon-deep"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
                </button>
              </div>

              <button
                type="submit"
                disabled={busy || !CMS_API_CONFIGURED}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-maroon-deep py-3.5 font-display text-[13px] font-bold uppercase tracking-[0.16em] text-white transition-colors hover:bg-maroon-rich disabled:cursor-not-allowed disabled:opacity-50"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                {busy ? 'Signing in…' : 'Sign in'}
              </button>

              <p className="mt-6 text-center text-[13.5px] leading-relaxed text-charcoal/55">
                Use the admin credentials provided by the backend team.
                <br />
                The token is stored in this browser only.
              </p>
            </form>
          )}
        </div>

        {/* gold + blue wave at the card foot */}
        <svg
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full"
          viewBox="0 0 480 48"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 28 C 80 8, 160 44, 240 26 S 400 6, 480 24 L 480 48 L 0 48 Z"
            fill="#C9A227"
            opacity="0.85"
          />
          <path
            d="M0 36 C 90 20, 180 48, 270 32 S 410 22, 480 34 L 480 48 L 0 48 Z"
            fill="#1E5A8A"
          />
        </svg>
      </div>
    </main>
  );
}

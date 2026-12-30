'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/api/AuthContext';
import { WakingNote } from '@/components/WakeServer';

// First the email address, then the code from the inbox with the new password, then signed in.
export default function ForgotPassword() {
  const { forgotPassword, resetPassword } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [code, setCode] = useState('');
  const [password, setPassword] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function run(work) {
    setError(''); setNote(''); setBusy(true);
    try {
      await work();
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setBusy(false);
    }
  }

  const send = (to) => run(async () => {
    await forgotPassword(to);
    if (sentTo) setNote('We sent a new code. The older one no longer works.');
    setSentTo(to);
  });

  function submit(e) {
    e.preventDefault();
    if (!sentTo) return send(email);
    return run(async () => {
      await resetPassword(sentTo, code, password);
      router.push('/owner/inventory');
    });
  }

  return (
    <div className="login-wrap">
      <form className="card login-card" onSubmit={submit}>
        <h1>🍛 {sentTo ? 'Set a new password' : 'Forgot password?'}</h1>
        <p className="muted">
          {sentTo
            ? <>If <strong>{sentTo}</strong> has an account, a 6-digit code is on its way. It works for 5 minutes.</>
            : 'We send a code to your email address.'}
        </p>

        {!sentTo && (
          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" autoFocus required />
          </label>
        )}
        {sentTo && (
          <>
            <label>
              Code
              <input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} inputMode="numeric"
                autoComplete="one-time-code" placeholder="000000" maxLength={6} autoFocus required />
            </label>
            <label>
              New password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-password"
                minLength={6} maxLength={72} required />
            </label>
          </>
        )}

        {error && <div className="alert error" role="alert">{error}</div>}
        {note && <p className="muted" role="status">{note}</p>}

        <button className="btn btn-primary" disabled={busy || (sentTo && code.length !== 6)}>
          {busy ? '…' : sentTo ? 'Save and sign in' : 'Send code'}
        </button>
        <WakingNote busy={busy} />
        {sentTo && (
          <button type="button" className="btn btn-ghost" disabled={busy} onClick={() => send(sentTo)} style={{ marginTop: 10 }}>
            Send again
          </button>
        )}
        <Link href="/login" className="btn btn-ghost" style={{ textAlign: 'center', textDecoration: 'none', display: 'block', marginTop: 10 }}>
          Back to sign in
        </Link>
      </form>
    </div>
  );
}

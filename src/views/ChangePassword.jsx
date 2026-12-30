'use client';

import { useState } from 'react';
import { useAuth } from '@/api/AuthContext';
import { WakingNote } from '@/components/WakeServer';

export default function ChangePassword() {
  const { changePassword } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError(''); setDone(false); setBusy(true);
    try {
      await changePassword(current, next);
      setCurrent(''); setNext(''); setDone(true);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="card login-card" onSubmit={submit}>
      <h1>Change password</h1>
      <label>
        Current password
        <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" required />
      </label>
      <label>
        New password
        <input type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" minLength={6} maxLength={72} required />
      </label>
      {error && <div className="alert error" role="alert">{error}</div>}
      {done && <p className="muted" role="status">Your password is changed. Other browsers have to sign in again.</p>}
      <button className="btn btn-primary" disabled={busy}>{busy ? '…' : 'Change password'}</button>
      <WakingNote busy={busy} />
    </form>
  );
}

'use client';

import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Payments() {
  const [pos, setPOs] = useState({ purchase_orders: [] });
  const [selected, setSelected] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalStatus, setModalStatus] = useState('idle'); // idle | processing | success | error
  const [modalMessage, setModalMessage] = useState('');

  async function load() {
    try {
      const { data } = await api.get('/purchase-orders');
      setPOs(data);
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    }
  }

  useEffect(() => { load(); }, []);

  const pendingPayments = pos.purchase_orders.filter((p) => p.status === 'approved' && !p.paid_at);
  const history = pos.purchase_orders.filter((p) => p.paid_at || p.status === 'paid');

  const handleSelectAll = (e) => {
    if (e.target.checked) setSelected(pendingPayments.map((p) => p.po_id));
    else setSelected([]);
  };

  const handleToggle = (po_id) => {
    setSelected((prev) => prev.includes(po_id) ? prev.filter((id) => id !== po_id) : [...prev, po_id]);
  };

  // 1. Trigger the Email
  async function sendPaymentEmail() {
    if (selected.length === 0) return;
    setBusy(true); setError('');
    try {
      await api.post('/purchase-orders/request-payment', { po_ids: selected });
      alert('Payment review email sent! (Check your backend logs or email client)');
    } catch (err) {
      setError(err.response?.data?.error || err.message);
    } finally {
      setBusy(false);
    }
  }

  // 2. Open the Dummy Modal (triggers the real API)
  function openPayModal() {
    if (selected.length === 0) return;
    setShowModal(true);
    setModalStatus('idle');
  }

  async function executePayment(success) {
    setModalStatus('processing');
    setModalMessage(success ? 'Processing payment...' : 'Processing payment (will fail)...');

    setTimeout(async () => {
      if (!success) {
        setModalStatus('error');
        setModalMessage('Payment declined by gateway (Simulated).');
        return;
      }

      try {
        await api.patch('/purchase-orders/pay', { po_ids: selected });
        setModalStatus('success');
        setModalMessage(`Successfully paid ${selected.length} purchase order(s).`);
        setSelected([]);
        await load();
      } catch (err) {
        setModalStatus('error');
        setModalMessage(err.response?.data?.error || err.message);
      }
    }, 1500);
  }

  return (
    <div>
      <h1>Payments</h1>
      <p className="muted">Manage pending supplier payments and view payment history.</p>
      {error && <div className="alert error">{error}</div>}

      {/* --- PENDING PAYMENTS --- */}
      <div className="card mb-6" style={{ marginBottom: '2rem' }}>
        <div className="row-between" style={{ marginBottom: '1rem', alignItems: 'center' }}>
          <h2 style={{ margin: 0 }}>Pending Payments ({pendingPayments.length})</h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="btn btn-ghost"
              disabled={selected.length === 0 || busy}
              onClick={sendPaymentEmail}
            >
              Email Review Link
            </button>
            <button
              className="btn btn-primary"
              disabled={selected.length === 0 || busy}
              onClick={openPayModal}
            >
              {busy ? 'Processing…' : `Pay Selected (${selected.length})`}
            </button>
          </div>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <input type="checkbox" onChange={handleSelectAll} checked={pendingPayments.length > 0 && selected.length === pendingPayments.length} />
              </th>
              <th>PO</th>
              <th>Supplier</th>
              <th>Material</th>
              <th>Qty</th>
              <th>Approved Date</th>
            </tr>
          </thead>
          <tbody>
            {pendingPayments.map((p) => (
              <tr key={p.po_id}>
                <td>
                  <input type="checkbox" checked={selected.includes(p.po_id)} onChange={() => handleToggle(p.po_id)} />
                </td>
                <td className="mono">{p.po_id}</td>
                <td>{p.supplier}</td>
                <td>{p.material_id}</td>
                <td>{p.qty} {p.unit}</td>
                <td>{new Date(p.approved_at).toLocaleDateString()}</td>
              </tr>
            ))}
            {pendingPayments.length === 0 && <tr><td colSpan="6" className="muted">No pending payments.</td></tr>}
          </tbody>
        </table>
      </div>

      {/* --- PAYMENT HISTORY --- */}
      <div className="card">
        <h2>Payment History</h2>
        <table className="table" style={{ marginTop: '1rem' }}>
          <thead>
            <tr>
              <th>PO</th>
              <th>Supplier</th>
              <th>Material</th>
              <th>Qty</th>
              <th>Paid On</th>
            </tr>
          </thead>
          <tbody>
            {history.map((p) => (
              <tr key={p.po_id}>
                <td className="mono">{p.po_id}</td>
                <td>{p.supplier}</td>
                <td>{p.material_id}</td>
                <td>{p.qty} {p.unit}</td>
                <td>{p.paid_at ? new Date(p.paid_at).toLocaleString() : 'Paid (date missing)'}</td>
              </tr>
            ))}
            {history.length === 0 && <tr><td colSpan="5" className="muted">No payment history yet.</td></tr>}
          </tbody>
        </table>
      </div>

      {/* --- DUMMY PAYMENT MODAL --- */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: '2rem', borderRadius: '12px', maxWidth: '400px', width: '90%', textAlign: 'center', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', color: '#1a202c' }}>
            {modalStatus === 'idle' && (
              <>
                <h2 style={{ marginTop: 0 }}>Simulate Payment</h2>
                <p style={{ color: '#4a5568' }}>Choose the outcome of the payment gateway.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                  <button className="btn btn-primary" style={{ background: '#38a169' }} onClick={() => executePayment(true)}>Simulate Success</button>
                  <button className="btn btn-danger" style={{ background: '#e53e3e' }} onClick={() => executePayment(false)}>Simulate Failure</button>
                  <button className="btn btn-ghost" style={{ marginTop: '10px' }} onClick={() => setShowModal(false)}>Cancel</button>
                </div>
              </>
            )}
            {modalStatus === 'processing' && (
              <>
                <h2 style={{ marginTop: 0 }}>Processing…</h2>
                <p style={{ color: '#4a5568' }}>{modalMessage}</p>
              </>
            )}
            {modalStatus === 'success' && (
              <>
                <h2 style={{ marginTop: 0, color: '#38a169' }}>Success!</h2>
                <p style={{ color: '#4a5568' }}>{modalMessage}</p>
                <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => setShowModal(false)}>Close</button>
              </>
            )}
            {modalStatus === 'error' && (
              <>
                <h2 style={{ marginTop: 0, color: '#e53e3e' }}>Payment Failed</h2>
                <p style={{ color: '#4a5568' }}>{modalMessage}</p>
                <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => setShowModal(false)}>Close</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
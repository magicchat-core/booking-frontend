'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import api from '../api/client';

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const poIdsString = searchParams.get('po_ids');
  const poIds = poIdsString ? poIdsString.split(',') : [];

  const [status, setStatus] = useState('idle'); // idle | processing | success | error
  const [message, setMessage] = useState('');
  const [pos, setPOs] = useState([]);

  useEffect(() => {
    // Fetch details to show a summary (optional but good UX)
    async function fetchDetails() {
      try {
        const { data } = await api.get('/purchase-orders');
        const selectedPOs = data.purchase_orders.filter(p => poIds.includes(p.po_id));
        setPOs(selectedPOs);
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.error || err.message);
      }
    }
    if (poIds.length > 0) fetchDetails();
  }, []);

  async function executePayment(success) {
    setStatus('processing');
    setMessage(success ? 'Processing payment...' : 'Processing payment (will fail)...');

    setTimeout(async () => {
      if (!success) {
        setStatus('error');
        setMessage('Payment declined by gateway (Simulated).');
        return;
      }

      try {
        await api.patch('/purchase-orders/pay', { po_ids: poIds });
        setStatus('success');
        setMessage(`Successfully paid ${poIds.length} purchase order(s).`);
      } catch (err) {
        setStatus('error');
        setMessage(err.response?.data?.error || err.message);
      }
    }, 1500);
  }

  if (poIds.length === 0) {
    return <div className="card error">No Purchase Orders selected. <button className="btn btn-ghost" onClick={() => router.push('/owner/payments')}>Go Back</button></div>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1>Process Payment</h1>
      <p className="muted">You are about to process payment for the following POs:</p>
      
      <div className="card mb-6" style={{ marginBottom: '2rem' }}>
        <ul style={{ paddingLeft: '20px', margin: 0 }}>
          {pos.map(p => (
            <li key={p.po_id} style={{ marginBottom: '8px' }}>
              <strong>{p.po_id}</strong> — {p.supplier} ({p.qty} {p.unit} {p.material_id})
            </li>
          ))}
          {pos.length === 0 && poIds.map(id => <li key={id}>{id}</li>)}
        </ul>
      </div>

      <div className="card">
        {status === 'idle' && (
          <>
            <h2>Simulate Payment Gateway</h2>
            <p className="muted">Click an option below to trigger the API.</p>
            <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
              <button className="btn btn-primary" style={{ background: '#38a169' }} onClick={() => executePayment(true)}>Simulate Success</button>
              <button className="btn btn-danger" style={{ background: '#e53e3e' }} onClick={() => executePayment(false)}>Simulate Failure</button>
              <button className="btn btn-ghost" onClick={() => router.push('/owner/payments')}>Cancel</button>
            </div>
          </>
        )}

        {status === 'processing' && (
          <div className="alert info">{message}</div>
        )}

        {status === 'success' && (
          <div>
            <div className="alert success" style={{ background: '#f0fff4', color: '#22543d', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#38a169' }}>Success!</h3>
              <p style={{ margin: 0 }}>{message}</p>
            </div>
            <button className="btn btn-primary" onClick={() => router.push('/owner/payments')}>Return to Payments</button>
          </div>
        )}

        {status === 'error' && (
          <div>
            <div className="alert error" style={{ background: '#fff5f5', color: '#742a2a', padding: '16px', borderRadius: '8px', marginBottom: '16px' }}>
              <h3 style={{ margin: '0 0 8px 0', color: '#e53e3e' }}>Payment Failed</h3>
              <p style={{ margin: 0 }}>{message}</p>
            </div>
            <button className="btn btn-ghost" onClick={() => setStatus('idle')}>Try Again</button>
            <button className="btn btn-ghost" onClick={() => router.push('/owner/payments')} style={{ marginLeft: '10px' }}>Go Back</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Checkout() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
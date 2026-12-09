'use client';

import { useEffect, useState } from 'react';
import api from '../api/client';

export default function Payments() {
    const [pos, setPOs] = useState({ purchase_orders: [] });
    const [selected, setSelected] = useState([]);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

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
            alert('Payment review email sent!');
        } catch (err) {
            setError(err.response?.data?.error || err.message);
        } finally {
            setBusy(false);
        }
    }

    // 2. Open the Backend HTML Page directly
    function goToBackendCheckout() {
        if (selected.length === 0) return;

        // Try to find the token in common localStorage keys or Axios headers
        const token =
            localStorage.getItem('crm_token') ||
            localStorage.getItem('access_token') ||
            localStorage.getItem('jwt') ||
            api.defaults.headers.common['Authorization']?.split(' ')[1] ||
            '';

        if (!token) {
            alert("Could not find auth token. Please check localStorage keys.");
            return;
        }

        // Use the correct backend base URL
        // (If NEXT_PUBLIC_API_URL is not set, default to your IP)
        const base = process.env.NEXT_PUBLIC_API_URL || 'http://122.160.157.99:3001';
        const url = `${base}/po-payment?po_ids=${encodeURIComponent(selected.join(','))}&token=${encodeURIComponent(token)}`;

        window.open(url, '_blank');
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
                            onClick={goToBackendCheckout}
                        >
                            Pay Selected ({selected.length})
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
        </div>
    );
}
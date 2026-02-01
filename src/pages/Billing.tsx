import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Plus, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export const Billing: React.FC = () => {
    const { patients, invoices, addInvoice, updateInvoiceStatus } = useData();
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        patientId: '',
        amount: '',
        description: '',
        status: 'unpaid' as const
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addInvoice({
            patientId: formData.patientId,
            amount: parseInt(formData.amount),
            description: formData.description,
            status: formData.status as 'paid' | 'pending' | 'unpaid',
            date: new Date().toISOString().split('T')[0]
        });
        setShowForm(false);
        setFormData({ patientId: '', amount: '', description: '', status: 'unpaid' });
    };

    const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((sum, i) => sum + i.amount, 0);
    const pendingRevenue = invoices.filter(i => i.status !== 'paid').reduce((sum, i) => sum + i.amount, 0);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <h1>Kassa va To'lovlar</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="btn btn-primary"
                >
                    <Plus size={20} /> Yangi hisob yaratish
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: '5px solid #4caf50' }}>
                    <div style={{ width: 56, height: 56, borderRadius: '16px', background: '#e8f5e9', color: '#2e7d32', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <CheckCircle size={28} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>Jami to'langan</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#2e7d32' }}>{totalRevenue.toLocaleString()} so'm</div>
                    </div>
                </div>
                <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', borderLeft: '5px solid #ffa000' }}>
                    <div style={{ width: 56, height: 56, borderRadius: '16px', background: '#fff3e0', color: '#ef6c00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Clock size={28} />
                    </div>
                    <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>Kutilayotgan to'lovlar</div>
                        <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#ef6c00' }}>{pendingRevenue.toLocaleString()} so'm</div>
                    </div>
                </div>
            </div>

            {showForm && (
                <div className="card" style={{ marginBottom: '3rem', border: '1.5px solid var(--color-primary)', animation: 'slideDown 0.3s ease-out' }}>
                    <h2 style={{ marginBottom: '2rem' }}>Yangi hisob yaratish</h2>
                    <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                        <div className="input-group">
                            <label className="label">Mijozni tanlang</label>
                            <select
                                className="input"
                                value={formData.patientId}
                                onChange={e => setFormData({ ...formData, patientId: e.target.value })}
                                required
                            >
                                <option value="">Tanlang...</option>
                                {patients.map(p => (
                                    <option key={p.id} value={p.id}>{p.fullName}</option>
                                ))}
                            </select>
                        </div>
                        <div className="input-group">
                            <label className="label">Summa (so'm)</label>
                            <input
                                type="number"
                                className="input"
                                value={formData.amount}
                                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                                placeholder="500,000"
                                required
                            />
                        </div>
                        <div className="input-group" style={{ gridColumn: 'span 2' }}>
                            <label className="label">Izoh</label>
                            <input
                                className="input"
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                placeholder="Muolajalar uchun to'lov..."
                                required
                            />
                        </div>
                        <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1rem' }}>
                            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">Bekor qilish</button>
                            <button type="submit" className="btn btn-primary">Yaratish</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: '0' }}>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ paddingLeft: '2rem' }}>Sana</th>
                                <th>Mijoz</th>
                                <th>Summa</th>
                                <th>Izoh</th>
                                <th>Holati</th>
                                <th style={{ textAlign: 'right', paddingRight: '2rem' }}>Amallar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoices.length > 0 ? [...invoices].reverse().map(inv => {
                                const patient = patients.find(p => p.id === inv.patientId);
                                return (
                                    <tr key={inv.id}>
                                        <td style={{ paddingLeft: '2rem', color: 'var(--color-text-secondary)' }}>{inv.date}</td>
                                        <td style={{ fontWeight: 600 }}>{patient?.fullName || 'Noma\'lum'}</td>
                                        <td style={{ fontWeight: 700, color: 'var(--color-text)' }}>{inv.amount.toLocaleString()} so'm</td>
                                        <td style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{inv.description}</td>
                                        <td>
                                            <StatusBadge status={inv.status} />
                                        </td>
                                        <td style={{ textAlign: 'right', paddingRight: '2rem' }}>
                                            {inv.status !== 'paid' && (
                                                <button
                                                    onClick={() => updateInvoiceStatus(inv.id, 'paid')}
                                                    className="btn btn-primary"
                                                    style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}
                                                >
                                                    To'landi deb belgilash
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                )
                            }) : (
                                <tr>
                                    <td colSpan={6} style={{ padding: '4rem', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                                        Hozircha hisob-fakturalar yo'q
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
    const config: any = {
        paid: { icon: <CheckCircle size={14} />, label: 'To\'langan', color: '#2e7d32', bg: '#e8f5e9' },
        pending: { icon: <Clock size={14} />, label: 'Kutilmoqda', color: '#ffa000', bg: '#fff3e0' },
        unpaid: { icon: <AlertCircle size={14} />, label: 'To\'lanmagan', color: '#d32f2f', bg: '#ffebee' }
    };
    const c = config[status] || config.unpaid;
    return (
        <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            padding: '0.35rem 0.85rem',
            borderRadius: '2rem',
            background: c.bg,
            color: c.color,
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase'
        }}>
            {c.icon} {c.label}
        </span>
    );
};

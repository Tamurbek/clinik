import React from 'react';
import { Users, Activity, DollarSign, Calendar } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
    const { patients, invoices, treatments } = useData();
    const navigate = useNavigate();

    const today = new Date().toISOString().split('T')[0];
    const newToday = patients.filter(p => p.arrivalDate === today).length;

    // Count all checked treatments
    const treatmentsDone = Object.values(treatments).filter(v => v).length;

    const todayRevenue = invoices
        .filter(i => i.date === today && i.status === 'paid')
        .reduce((sum, i) => sum + i.amount, 0);

    return (
        <div>
            <h1>Bosh sahifa</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
                <StatCard
                    icon={<Users size={24} />}
                    label="Jami Mijozlar"
                    value={patients.length.toString()}
                    color="#8bc34a"
                    bg="#f1f8e9"
                />
                <StatCard
                    icon={<Activity size={24} />}
                    label="Muolajalar (Jami)"
                    value={treatmentsDone.toString()}
                    color="#2196f3"
                    bg="#e3f2fd"
                />
                <StatCard
                    icon={<Calendar size={24} />}
                    label="Bugungi qabul"
                    value={newToday.toString()}
                    color="#ffa726"
                    bg="#fff3e0"
                />
                <StatCard
                    icon={<DollarSign size={24} />}
                    label="Kassa (Bugun)"
                    value={`${todayRevenue.toLocaleString()} so'm`}
                    color="#7e57c2"
                    bg="#f3e5f5"
                />
            </div>

            <div className="card" style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <h2>Oxirgi ro'yxatga olinganlar</h2>
                    <button className="btn btn-primary" onClick={() => navigate('/patients')}>
                        Mijozlar ro'yxati
                    </button>
                </div>

                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>F.I.O</th>
                                <th>Yoshi</th>
                                <th>Kelgan vaqti</th>
                                <th>Holati</th>
                                <th>Amallar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.slice(0, 5).map(patient => (
                                <tr key={patient.id}>
                                    <td style={{ fontWeight: 600, color: 'var(--color-text)' }}>{patient.fullName}</td>
                                    <td>{patient.age}</td>
                                    <td>{patient.arrivalDate}</td>
                                    <td>
                                        <span style={{
                                            padding: '0.35rem 0.85rem',
                                            borderRadius: '2rem',
                                            background: patient.status === 'active' ? '#e8f5e9' : '#f1f5f9',
                                            color: patient.status === 'active' ? '#2e7d32' : '#64748b',
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.02em'
                                        }}>
                                            {patient.status === 'active' ? 'Faol' : 'Chiqarilgan'}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => navigate(`/treatment/${patient.id}`)}
                                            style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontWeight: '600', cursor: 'pointer', fontSize: '0.85rem' }}
                                        >
                                            Ko'rish
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {patients.length === 0 && (
                                <tr>
                                    <td colSpan={5} style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                                        Hozircha mijozlar yo'q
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

const StatCard: React.FC<{ icon: React.ReactNode, label: string, value: string, color: string, bg: string }> = ({ icon, label, value, color, bg }) => (
    <div className="card stat-card" style={{ borderLeftColor: color }}>
        <div style={{
            width: 56, height: 56, borderRadius: '16px', backgroundColor: bg, color: color,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
            {icon}
        </div>
        <div>
            <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>{label}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>{value}</div>
        </div>
    </div>
);

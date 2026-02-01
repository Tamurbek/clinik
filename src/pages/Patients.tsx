import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, Edit, Trash2, FileText, UserPlus } from 'lucide-react';

export const Patients: React.FC = () => {
    const { patients, deletePatient } = useData();
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredPatients = patients.filter(p =>
        p.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.phone.includes(searchTerm)
    );

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <h1>Mijozlar ro'yxati</h1>
                <button onClick={() => navigate('/register')} className="btn btn-primary">
                    <UserPlus size={20} /> Yangi mijoz qo'shish
                </button>
            </div>

            <div className="card" style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem 1.5rem' }}>
                <Search size={22} color="var(--color-primary)" />
                <input
                    className="input"
                    style={{ border: 'none', background: 'none', padding: '0.5rem', boxShadow: 'none' }}
                    placeholder="Ism yoki telefon raqami orqali qidirish..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="card" style={{ padding: '0' }}>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th style={{ paddingLeft: '2rem' }}>F.I.O</th>
                                <th>Yoshi</th>
                                <th>Telefon</th>
                                <th>Kelgan sanasi</th>
                                <th>Holati</th>
                                <th style={{ textAlign: 'right', paddingRight: '2rem' }}>Amallar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredPatients.length > 0 ? filteredPatients.map(patient => (
                                <tr key={patient.id}>
                                    <td style={{ paddingLeft: '2rem', fontWeight: 600, color: 'var(--color-text)' }}>{patient.fullName}</td>
                                    <td>{patient.age} yosh</td>
                                    <td>{patient.phone}</td>
                                    <td>{patient.arrivalDate}</td>
                                    <td>
                                        <span style={{
                                            padding: '0.35rem 0.85rem',
                                            borderRadius: '2rem',
                                            background: patient.status === 'active' ? '#e8f5e9' : '#f1f5f9',
                                            color: patient.status === 'active' ? '#2e7d32' : '#64748b',
                                            fontSize: '0.75rem',
                                            fontWeight: 700,
                                            textTransform: 'uppercase'
                                        }}>
                                            {patient.status === 'active' ? 'Faol' : 'Chiqarilgan'}
                                        </span>
                                    </td>
                                    <td style={{ textAlign: 'right', paddingRight: '2rem' }}>
                                        <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                            <button
                                                className="btn-icon"
                                                style={{ ...iconBtnStyle, background: '#e3f2fd', color: '#1976d2' }}
                                                title="Muolaja daftari"
                                                onClick={() => navigate(`/treatment/${patient.id}`)}
                                            >
                                                <FileText size={18} />
                                            </button>
                                            <button
                                                className="btn-icon"
                                                style={{ ...iconBtnStyle, background: '#f8fafc', color: '#64748b' }}
                                                title="Ko'rish"
                                            >
                                                <Eye size={18} />
                                            </button>
                                            <button
                                                className="btn-icon"
                                                style={{ ...iconBtnStyle, background: '#fff3e0', color: '#ef6c00' }}
                                                title="Tahrirlash"
                                                onClick={() => navigate(`/edit/${patient.id}`)}
                                            >
                                                <Edit size={18} />
                                            </button>
                                            <button
                                                className="btn-icon"
                                                style={{ ...iconBtnStyle, background: '#ffebee', color: '#d32f2f' }}
                                                title="O'chirish"
                                                onClick={() => {
                                                    if (window.confirm('Haqiqatan ham o\'chirmoqchimisiz?')) {
                                                        deletePatient(patient.id);
                                                    }
                                                }}
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={6} style={{ padding: '4rem', textAlign: 'center', color: 'var(--color-text-secondary)' }}>
                                        Mijozlar topilmadi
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

const iconBtnStyle: React.CSSProperties = {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'transform 0.2s',
};

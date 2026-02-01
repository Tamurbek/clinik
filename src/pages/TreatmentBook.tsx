import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PROCEDURES } from '../types';
import { useData } from '../context/DataContext';
import { Save, Printer, ArrowLeft, User, DoorOpen } from 'lucide-react';

export const TreatmentBook: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { patients, treatments, toggleTreatment, updatePatient } = useData();

    const patient = patients.find(p => p.id === id);

    useEffect(() => {
        if (!id && patients.length > 0) {
            navigate(`/treatment/${patients[0].id}`, { replace: true });
        }
    }, [id, patients, navigate]);

    if (!patient) {
        return (
            <div style={{ textAlign: 'center', marginTop: '6rem' }}>
                <h2 style={{ color: 'var(--color-text-secondary)' }}>Mijoz topilmadi</h2>
                <button className="btn btn-primary" style={{ marginTop: '1rem' }} onClick={() => navigate('/patients')}>
                    Ro'yxatga qaytish
                </button>
            </div>
        );
    }

    const getTreatmentDate = (arrivalDate: string, dayIndex: number) => {
        const date = new Date(arrivalDate);
        date.setDate(date.getDate() + (dayIndex - 1));
        return date.toLocaleDateString('uz-UZ', { day: '2-digit', month: '2-digit' });
    };

    const days = Array.from({ length: 15 }, (_, i) => i + 1);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
                <div>
                    <div className="no-print">
                        <button
                            onClick={() => navigate('/patients')}
                            className="btn btn-secondary"
                            style={{ padding: '0.5rem 1rem', marginBottom: '1rem', fontSize: '0.85rem' }}
                        >
                            <ArrowLeft size={16} /> Ortga qaytish
                        </button>
                    </div>
                    <h1>Muolaja daftarchasi</h1>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '0.5rem' }}>
                        <div style={infoBadgeStyle}>
                            <User size={16} color="var(--color-primary-dark)" />
                            <span>Mijoz: <strong style={{ color: 'var(--color-text)' }}>{patient.fullName}</strong></span>
                        </div>
                        <div style={infoBadgeStyle}>
                            <DoorOpen size={16} color="var(--color-primary-dark)" />
                            <span>Xona:</span>
                            <input
                                type="text"
                                className="input"
                                style={{ width: '60px', padding: '0.25rem 0.5rem', height: '32px', textAlign: 'center', border: '1px solid var(--color-border)', borderRadius: '6px' }}
                                value={patient.notes || ''}
                                onChange={(e) => updatePatient(patient.id, { notes: e.target.value })}
                                placeholder="№"
                            />
                        </div>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }} className="no-print">
                    <button className="btn btn-secondary" onClick={() => window.print()}>
                        <Printer size={18} /> Chop etish
                    </button>
                    <button className="btn btn-primary">
                        <Save size={18} /> Saqlash
                    </button>
                </div>
            </div>

            <div className="card" style={{ padding: '1.5rem' }}>
                <div className="treatment-grid-container">
                    <div className="treatment-grid">
                        <div className="grid-header">
                            <div className="grid-cell" style={{ borderRight: '1px solid var(--color-border)' }}>№</div>
                            <div className="grid-cell name-cell" style={{ borderRight: '1px solid var(--color-border)' }}>Muolaja nomi</div>
                            <div className="grid-cell" style={{ fontSize: '0.75rem', borderRight: '1px solid var(--color-border)' }}>Xona</div>
                            {days.map(day => (
                                <div key={day} className="grid-cell" style={{ fontSize: '0.75rem', fontWeight: '800' }}>
                                    {getTreatmentDate(patient.arrivalDate, day)}
                                </div>
                            ))}
                        </div>

                        {PROCEDURES.map((proc, index) => (
                            <div key={proc.id} className="grid-row">
                                <div className="grid-cell" style={{ borderRight: '1px solid var(--color-border)', background: '#f8fafc', color: 'var(--color-text-secondary)', fontWeight: '600' }}>
                                    {index + 1}
                                </div>
                                <div className="grid-cell name-cell" style={{ borderRight: '1px solid var(--color-border)' }}>
                                    {proc.name}
                                </div>
                                <div className="grid-cell" style={{ borderRight: '1px solid var(--color-border)', color: 'var(--color-primary-dark)', fontWeight: '700' }}>
                                    {proc.cabinet}
                                </div>
                                {days.map(day => {
                                    const key = `${patient.id}_${proc.id}_${day}`;
                                    const isChecked = treatments[key];
                                    return (
                                        <div
                                            key={day}
                                            className={`grid-cell checkbox-cell ${isChecked ? 'checked' : ''}`}
                                            onClick={() => toggleTreatment(patient.id, proc.id, day)}
                                        >
                                            {/* Checkmark handled by CSS ::after */}
                                        </div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const infoBadgeStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.625rem',
    background: '#f1f8e9',
    padding: '0.5rem 1rem',
    borderRadius: '12px',
    fontSize: '0.95rem',
    color: 'var(--color-text-secondary)',
    border: '1px solid #dcedc8'
};

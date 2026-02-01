import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate, useParams } from 'react-router-dom';
import { User, Phone, Calendar, Hash, FileText, ArrowLeft, Check } from 'lucide-react';

export const Registration: React.FC = () => {
    const { addPatient, updatePatient, patients } = useData();
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const isEditMode = !!id;

    const [formData, setFormData] = useState({
        fullName: '',
        age: '',
        phone: '',
        arrivalDate: new Date().toISOString().split('T')[0],
        dischargeDate: '',
        notes: '',
        status: 'active' as 'active' | 'discharged'
    });

    useEffect(() => {
        if (isEditMode) {
            const patient = patients.find(p => p.id === id);
            if (patient) {
                setFormData({
                    fullName: patient.fullName,
                    age: patient.age.toString(),
                    phone: patient.phone,
                    arrivalDate: patient.arrivalDate,
                    dischargeDate: patient.dischargeDate,
                    notes: patient.notes || '',
                    status: patient.status
                });
            }
        }
    }, [id, patients, isEditMode]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const patientData = {
            fullName: formData.fullName,
            age: parseInt(formData.age),
            phone: formData.phone,
            arrivalDate: formData.arrivalDate,
            dischargeDate: formData.dischargeDate,
            notes: formData.notes,
            status: formData.status
        };

        if (isEditMode && id) {
            updatePatient(id, patientData);
            alert('Mijoz ma\'lumotlari yangilandi!');
        } else {
            addPatient(patientData);
            alert('Mijoz muvaffaqiyatli ro\'yxatga olindi!');
        }
        navigate('/patients');
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <button
                onClick={() => navigate('/patients')}
                className="btn btn-secondary"
                style={{ marginBottom: '1.5rem', padding: '0.5rem 1rem' }}
            >
                <ArrowLeft size={18} /> Ortga qaytish
            </button>

            <h1>{isEditMode ? 'Mijozni tahrirlash' : 'Yangi mijozni ro\'yxatga olish'}</h1>

            <div className="card" style={{ padding: '3rem' }}>
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Full Name */}
                    <div className="input-group">
                        <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <User size={16} color="var(--color-primary)" />
                            F.I.O
                        </label>
                        <input
                            id="fullName"
                            name="fullName"
                            className="input"
                            placeholder="Masalan: Abdullayev Botir"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        {/* Age */}
                        <div className="input-group">
                            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Hash size={16} color="var(--color-primary)" />
                                Yoshi
                            </label>
                            <input
                                id="age"
                                name="age"
                                type="number"
                                className="input"
                                placeholder="45"
                                value={formData.age}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        {/* Phone */}
                        <div className="input-group">
                            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Phone size={16} color="var(--color-primary)" />
                                Telefon raqami
                            </label>
                            <input
                                id="phone"
                                name="phone"
                                className="input"
                                placeholder="+998 90 123 45 67"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                        {/* Arrival Date */}
                        <div className="input-group">
                            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Calendar size={16} color="var(--color-primary)" />
                                Kelgan sanasi
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    id="arrivalDate"
                                    name="arrivalDate"
                                    type="date"
                                    className="input"
                                    value={formData.arrivalDate}
                                    onChange={handleChange}
                                    required
                                    style={{
                                        appearance: 'none',
                                        WebkitAppearance: 'none',
                                        paddingLeft: '2.75rem'
                                    }}
                                />
                                <Calendar
                                    size={18}
                                    style={{
                                        position: 'absolute',
                                        left: '1rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--color-text-secondary)',
                                        pointerEvents: 'none'
                                    }}
                                />
                            </div>
                        </div>
                        {/* Discharge Date */}
                        <div className="input-group">
                            <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Calendar size={16} color="var(--color-primary)" />
                                Ketish sanasi (Reja)
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    id="dischargeDate"
                                    name="dischargeDate"
                                    type="date"
                                    className="input"
                                    value={formData.dischargeDate}
                                    onChange={handleChange}
                                    style={{
                                        appearance: 'none',
                                        WebkitAppearance: 'none',
                                        paddingLeft: '2.75rem'
                                    }}
                                />
                                <Calendar
                                    size={18}
                                    style={{
                                        position: 'absolute',
                                        left: '1rem',
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        color: 'var(--color-text-secondary)',
                                        pointerEvents: 'none'
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {isEditMode && (
                        <div className="input-group">
                            <label className="label">Holati</label>
                            <select id="status" name="status" className="input" value={formData.status} onChange={handleChange}>
                                <option value="active">Faol</option>
                                <option value="discharged">Chiqarilgan</option>
                            </select>
                        </div>
                    )}

                    <div className="input-group">
                        <label className="label" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <FileText size={16} color="var(--color-primary)" />
                            Qo'shimcha ma'lumot
                        </label>
                        <textarea
                            id="notes"
                            name="notes"
                            className="input"
                            rows={4}
                            placeholder="Tashxis yoki boshqa izohlar..."
                            value={formData.notes}
                            onChange={handleChange}
                            style={{ minHeight: '120px', resize: 'vertical' }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
                        <button type="button" onClick={() => navigate('/patients')} className="btn btn-secondary" style={{ flex: 1 }}>
                            Bekor qilish
                        </button>
                        <button type="submit" className="btn btn-primary" style={{ flex: 2 }}>
                            {isEditMode ? 'Ma\'lumotlarni saqlash' : (
                                <>
                                    <Check size={20} /> Ro'yxatga olish
                                </>
                            )}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

import React from 'react';
import { NavLink } from 'react-router-dom';
import { Users, Calendar, CreditCard, LayoutDashboard, UserPlus, ShieldCheck } from 'lucide-react';

export const Sidebar: React.FC = () => {
    return (
        <aside className="sidebar">
            <div style={{ padding: '0 0.5rem 3rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                    width: 42,
                    height: 42,
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    boxShadow: '0 4px 12px rgba(139, 195, 74, 0.4)'
                }}>
                    <ShieldCheck size={24} />
                </div>
                <div>
                    <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-text)', letterSpacing: '-0.02em' }}>Bio Balans</div>
                    <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'var(--color-primary-dark)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Medical Center</div>
                </div>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <NavLink to="/" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <LayoutDashboard size={20} style={{ marginRight: '0.75rem' }} />
                    Bosh sahifa
                </NavLink>
                <NavLink to="/register" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <UserPlus size={20} style={{ marginRight: '0.75rem' }} />
                    Registratsiya
                </NavLink>
                <NavLink to="/patients" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Users size={20} style={{ marginRight: '0.75rem' }} />
                    Mijozlar
                </NavLink>
                <NavLink to="/schedule" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <Calendar size={20} style={{ marginRight: '0.75rem' }} />
                    Muolaja daftari
                </NavLink>
                <NavLink to="/billing" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                    <CreditCard size={20} style={{ marginRight: '0.75rem' }} />
                    To'lovlar
                </NavLink>
            </nav>

            <div style={{ marginTop: 'auto', padding: '1.5rem', background: '#f8fafc', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: '600', color: 'var(--color-text-secondary)' }}>Yordam kerakmi?</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>Texnik qo'llab-quvvatlash:</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-primary-dark)', marginTop: '0.25rem' }}>+998 90 000 00 00</div>
            </div>
        </aside>
    );
};

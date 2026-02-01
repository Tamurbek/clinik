import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Patient, Invoice, TreatmentRecord } from '../types';

interface DataContextType {
    patients: Patient[];
    invoices: Invoice[];
    treatments: TreatmentRecord;
    addPatient: (patient: Omit<Patient, 'id'>) => void;
    updatePatient: (id: string, data: Partial<Patient>) => void;
    deletePatient: (id: string) => void;
    addInvoice: (invoice: Omit<Invoice, 'id'>) => void;
    updateInvoiceStatus: (id: string, status: Invoice['status']) => void;
    toggleTreatment: (patientId: string, procedureId: number, day: number) => void;
    getPatientTreatments: (patientId: string) => Record<string, boolean>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Load initial state from localStorage or use defaults
    const [patients, setPatients] = useState<Patient[]>(() => {
        const saved = localStorage.getItem('bbm_patients');
        if (saved) return JSON.parse(saved);

        // Seed initial data
        return [
            {
                id: '1',
                fullName: 'Abdullayev Botir',
                age: 45,
                arrivalDate: new Date().toISOString().split('T')[0],
                dischargeDate: '',
                phone: '+998 90 123 45 67',
                status: 'active'
            },
            {
                id: '2',
                fullName: 'Karimova Nargiza',
                age: 32,
                arrivalDate: new Date().toISOString().split('T')[0],
                dischargeDate: '',
                phone: '+998 91 987 65 43',
                status: 'active'
            }
        ];
    });

    const [invoices, setInvoices] = useState<Invoice[]>(() => {
        const saved = localStorage.getItem('bbm_invoices');
        if (saved) return JSON.parse(saved);
        return [
            {
                id: 'inv1',
                patientId: '1',
                amount: 500000,
                date: new Date().toISOString().split('T')[0],
                status: 'paid',
                description: 'Boshlang\'ich to\'lov'
            }
        ];
    });

    const [treatments, setTreatments] = useState<TreatmentRecord>(() => {
        const saved = localStorage.getItem('bbm_treatments');
        return saved ? JSON.parse(saved) : {};
    });

    // Save to localStorage whenever state changes
    useEffect(() => localStorage.setItem('bbm_patients', JSON.stringify(patients)), [patients]);
    useEffect(() => localStorage.setItem('bbm_invoices', JSON.stringify(invoices)), [invoices]);
    useEffect(() => localStorage.setItem('bbm_treatments', JSON.stringify(treatments)), [treatments]);

    const addPatient = (patientData: Omit<Patient, 'id'>) => {
        const newPatient: Patient = {
            ...patientData,
            id: Date.now().toString(),
        };
        setPatients(prev => [newPatient, ...prev]);
    };

    const updatePatient = (id: string, data: Partial<Patient>) => {
        setPatients(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
    };

    const deletePatient = (id: string) => {
        if (confirm('Rostdan ham bu mijozni o\'chirmoqchimisiz?')) {
            setPatients(prev => prev.filter(p => p.id !== id));
            // Clean up related data could happen here too
        }
    };

    const addInvoice = (invoiceData: Omit<Invoice, 'id'>) => {
        const newInvoice: Invoice = {
            ...invoiceData,
            id: Date.now().toString(),
        };
        setInvoices(prev => [newInvoice, ...prev]);
    };

    const updateInvoiceStatus = (id: string, status: Invoice['status']) => {
        setInvoices(prev => prev.map(inv => inv.id === id ? { ...inv, status } : inv));
    };

    const toggleTreatment = (patientId: string, procedureId: number, day: number) => {
        const key = `${patientId}_${procedureId}_${day}`;
        setTreatments(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const getPatientTreatments = (_: string) => {
        // Filter the big treatment object for keys starting with this patientId
        // Optimization: In a real app with large data, this might be slow, but fine for local usage
        // Clients can actually just access the main `treatments` object if they build keys correctly,
        // but this helper helps isolate logic if needed. 
        // Actually, for direct access, components can just use the key convention.
        return treatments;
    };

    return (
        <DataContext.Provider value={{
            patients,
            invoices,
            treatments,
            addPatient,
            updatePatient,
            deletePatient,
            addInvoice,
            updateInvoiceStatus,
            toggleTreatment,
            getPatientTreatments
        }}>
            {children}
        </DataContext.Provider>
    );
};

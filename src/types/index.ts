export interface Patient {
    id: string;
    fullName: string;
    age: number;
    arrivalDate: string; // YYYY-MM-DD
    dischargeDate: string; // YYYY-MM-DD
    phone: string;
    notes?: string;
    status: 'active' | 'discharged';
}

export interface Procedure {
    id: number;
    name: string;
    cabinet: number;
}

// Stores the state of treatments for a specific patient
// recordId is typically "patientId_procedureId_dayIndex"
// value is boolean (true = completed)
export interface TreatmentRecord {
    [recordId: string]: boolean;
}

export interface Invoice {
    id: string;
    patientId: string;
    amount: number;
    date: string;
    status: 'paid' | 'pending' | 'unpaid';
    description: string;
}

export const PROCEDURES: Procedure[] = [
    { id: 1, name: 'Vibro massaj kravat', cabinet: 1 },
    { id: 2, name: 'Trenajo samolyot', cabinet: 2 },
    { id: 3, name: 'Komp. traktsion kravat', cabinet: 3 },
    { id: 4, name: 'Nugobest', cabinet: 4 },
    { id: 5, name: 'Bo\'yin tortish', cabinet: 6 },
    { id: 6, name: 'Magnit terapiya', cabinet: 6 },
    { id: 7, name: 'Elektroforez', cabinet: 7 },
    { id: 8, name: 'U.Z.T.', cabinet: 8 },
    { id: 9, name: 'Lazer terapiya', cabinet: 9 },
    { id: 10, name: 'U.V.CH.', cabinet: 10 },
    { id: 11, name: 'Banka', cabinet: 11 },
    { id: 12, name: 'Massaj', cabinet: 12 },
    { id: 13, name: 'Manual terapiya', cabinet: 13 },
    { id: 14, name: 'Limfodrenaj', cabinet: 14 },
    { id: 15, name: 'Darsenval', cabinet: 15 },
    { id: 16, name: 'Parafin', cabinet: 16 },
    { id: 17, name: 'Udarnaya volnovaya terapiya', cabinet: 17 },
    { id: 18, name: 'Ukol', cabinet: 18 },
];

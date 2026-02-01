import type { Patient } from '../types';

export const mockPatients: Patient[] = [
    {
        id: '1',
        fullName: 'Abdullayev Botir',
        age: 45,
        arrivalDate: '2023-10-25',
        dischargeDate: '2023-11-05',
        phone: '+998 90 123 45 67',
        status: 'active'
    },
    {
        id: '2',
        fullName: 'Karimova Nargiza',
        age: 32,
        arrivalDate: '2023-10-26',
        dischargeDate: '2023-11-06',
        phone: '+998 90 987 65 43',
        status: 'active'
    },
    {
        id: '3',
        fullName: 'Sodikov Ikrom',
        age: 58,
        arrivalDate: '2023-10-20',
        dischargeDate: '2023-10-30',
        phone: '+998 93 555 44 22',
        status: 'discharged'
    }
];

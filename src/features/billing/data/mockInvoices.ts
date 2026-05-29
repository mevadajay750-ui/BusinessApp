import type { Invoice } from '../types/invoice';

export const mockInvoices: Invoice[] = [
  {
    id: 'INV-001',
    customerName: 'Rajesh Patel',
    amount: 4500,
    status: 'paid',
    createdAt: '2026-05-28',
  },
  {
    id: 'INV-002',
    customerName: 'Priya Shah',
    amount: 8200,
    status: 'pending',
    createdAt: '2026-05-27',
  },
  {
    id: 'INV-003',
    customerName: 'Amit Desai',
    amount: 3100,
    status: 'overdue',
    createdAt: '2026-05-20',
  },
];

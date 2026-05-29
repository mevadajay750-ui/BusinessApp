export type InvoiceStatus = 'paid' | 'pending' | 'overdue';

export type Invoice = {
  id: string;
  customerName: string;
  amount: number;
  status: InvoiceStatus;
  createdAt: string;
};

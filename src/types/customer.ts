// Type definitions for customer data

export interface Customer {
  id: number;
  name: string;
  phone: string;
  email: string;
  score: number;
  lastMessageAt: Date;
  addedBy: string;
  avatar: string;
}

export interface CustomerListProps {
  totalCustomers: number;
  customersPerPage: number;
  customers: Customer[];
}

export interface SortConfig {
  column: keyof Customer | null;
  direction: 'asc' | 'desc';
}

export interface FilterOption {
  id: string;
  label: string;
}
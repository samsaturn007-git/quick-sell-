import { useState, useEffect, useMemo } from 'react';
import type { Customer, SortConfig } from '../types/customer';

// Generate customer data
const generateCustomers = (count: number): Customer[] => {
  const customers: Customer[] = [];
  const names = ['John Doe', 'Jane Smith', 'Michael Johnson', 'Emily Davis', 'Robert Brown', 'Sarah Wilson', 'David Lee', 'Lisa Anderson', 'James Taylor', 'Jennifer Martinez'];
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'company.com'];
  const addedByUsers = ['Kartikey Mishra', 'Priya Sharma', 'Rahul Verma', 'Anita Patel'];

  for (let i = 1; i <= count; i++) {
    const nameIndex = i % names.length;
    const name = names[nameIndex];
    const email = `${name.toLowerCase().replace(' ', '.')}${i}@${domains[i % domains.length]}`;
    const phone = `+91${7600000000 + i}`;
    const score = Math.floor(Math.random() * 50) + 1;
    const lastMessageAt = new Date(2024, 6, 12, 12, 45);
    const addedBy = addedByUsers[i % addedByUsers.length];
    const avatar = `https://i.pravatar.cc/150?img=${(i % 70) + 1}`;

    customers.push({
      id: i,
      name,
      phone,
      email,
      score,
      lastMessageAt,
      addedBy,
      avatar
    });
  }

  return customers;
};

export const useCustomerData = (totalRecords: number = 1000000) => {
  const [allCustomers, setAllCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate customers in batches to avoid blocking UI
    const batchSize = 10000;
    let currentBatch = 0;
    const totalBatches = Math.ceil(totalRecords / batchSize);

    const generateBatch = () => {
      if (currentBatch < totalBatches) {
        const start = currentBatch * batchSize;
        const end = Math.min(start + batchSize, totalRecords);
        const batch = generateCustomers(end - start);
        
        setAllCustomers(prev => [...prev, ...batch]);
        currentBatch++;
        
        // Schedule next batch
        setTimeout(generateBatch, 0);
      } else {
        setLoading(false);
      }
    };

    generateBatch();
  }, [totalRecords]);

  return { allCustomers, loading };
};

export const useFilteredCustomers = (
  customers: Customer[],
  searchQuery: string
): Customer[] => {
  return useMemo(() => {
    if (!searchQuery.trim()) {
      return customers;
    }

    const query = searchQuery.toLowerCase();
    return customers.filter(customer =>
      customer.name.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query) ||
      customer.phone.toLowerCase().includes(query)
    );
  }, [customers, searchQuery]);
};

export const useSortedCustomers = (
  customers: Customer[],
  sortConfig: SortConfig
): Customer[] => {
  return useMemo(() => {
    if (!sortConfig.column) {
      return customers;
    }

    const sorted = [...customers].sort((a, b) => {
      const aValue = a[sortConfig.column!];
      const bValue = b[sortConfig.column!];

      if (aValue instanceof Date && bValue instanceof Date) {
        return sortConfig.direction === 'asc'
          ? aValue.getTime() - bValue.getTime()
          : bValue.getTime() - aValue.getTime();
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc'
          ? aValue - bValue
          : bValue - aValue;
      }

      return 0;
    });

    return sorted;
  }, [customers, sortConfig]);
};
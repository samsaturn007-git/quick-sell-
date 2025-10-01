import { useState, useEffect, useRef, useCallback } from 'react';
import { Table, TableBody, TableContainer, Paper, CircularProgress, Box } from '@mui/material';
import type { Customer, SortConfig } from '../../types/customer';
import { CustomerTableHeader } from './CustomerTableHeader';
import { CustomerTableRow } from './CustomerTableRow';

interface CustomerTableProps {
  customers: Customer[];
  loading: boolean;
}

export const CustomerTable = ({ customers, loading }: CustomerTableProps) => {
  const [displayedCustomers, setDisplayedCustomers] = useState<Customer[]>([]);
  const [page, setPage] = useState(0);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [sortConfig, setSortConfig] = useState<SortConfig>({ column: null, direction: 'asc' });
  const observerTarget = useRef<HTMLDivElement>(null);
  const rowsPerPage = 30;

  // Load initial data
  useEffect(() => {
    if (customers.length > 0) {
      setDisplayedCustomers(customers.slice(0, rowsPerPage));
      setPage(0);
    }
  }, [customers]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          const nextPage = page + 1;
          const start = nextPage * rowsPerPage;
          const end = start + rowsPerPage;
          
          if (start < customers.length) {
            setDisplayedCustomers(prev => [...prev, ...customers.slice(start, end)]);
            setPage(nextPage);
          }
        }
      },
      { threshold: 0.1 }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [page, customers, loading]);

  const handleSelectAll = useCallback((checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(displayedCustomers.map(c => c.id)));
    } else {
      setSelectedIds(new Set());
    }
  }, [displayedCustomers]);

  const handleSelectOne = useCallback((id: number, checked: boolean) => {
    setSelectedIds(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(id);
      } else {
        newSet.delete(id);
      }
      return newSet;
    });
  }, []);

  const handleSort = useCallback((column: keyof Customer) => {
    setSortConfig(prev => ({
      column,
      direction: prev.column === column && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  }, []);

  const allSelected = displayedCustomers.length > 0 && selectedIds.size === displayedCustomers.length;
  const indeterminate = selectedIds.size > 0 && selectedIds.size < displayedCustomers.length;

  return (
    <TableContainer 
      component={Paper} 
      sx={{ 
        maxHeight: 'calc(100vh - 250px)',
        overflow: 'auto'
      }}
    >
      <Table stickyHeader>
        <CustomerTableHeader
          onSelectAll={handleSelectAll}
          allSelected={allSelected}
          indeterminate={indeterminate}
          sortConfig={sortConfig}
          onSort={handleSort}
        />
        <TableBody>
          {displayedCustomers.map((customer) => (
            <CustomerTableRow
              key={customer.id}
              customer={customer}
              isSelected={selectedIds.has(customer.id)}
              onSelect={handleSelectOne}
            />
          ))}
        </TableBody>
      </Table>
      <Box ref={observerTarget} sx={{ height: '20px', display: 'flex', justifyContent: 'center', p: 2 }}>
        {loading && <CircularProgress size={24} />}
      </Box>
    </TableContainer>
  );
};
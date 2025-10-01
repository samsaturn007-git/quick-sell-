import { useState, useMemo } from 'react';
import { Box, Stack, CircularProgress, Typography } from '@mui/material';
import { CustomerListHeader } from './CustomerListHeader';
import { CustomerListTitle } from './CustomerListTitle';
import { SearchBar } from './SearchBar';
import { FilterDropdown } from './FilterDropdown';
import { CustomerTable } from './CustomerTable';
import { useCustomerData, useFilteredCustomers, useSortedCustomers } from '../../hooks/useCustomerData';
import { useDebounce } from '../../hooks/useDebounce';
import type { SortConfig } from '../../types/customer';

export const CustomerList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<SortConfig>({ column: null, direction: 'asc' });
  
  const debouncedSearchQuery = useDebounce(searchQuery, 250);
  const { allCustomers, loading } = useCustomerData(1000000);
  
  const filteredCustomers = useFilteredCustomers(allCustomers, debouncedSearchQuery);
  const sortedCustomers = useSortedCustomers(filteredCustomers, sortConfig);

  const displayCount = useMemo(() => {
    return debouncedSearchQuery ? filteredCustomers.length : allCustomers.length;
  }, [debouncedSearchQuery, filteredCustomers.length, allCustomers.length]);

  if (loading && allCustomers.length === 0) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Generating 1 million customer records...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#FFFFFF' }}>
      <CustomerListHeader />
      
      <Box sx={{ p: 3 }}>
        <CustomerListTitle count={displayCount} />
        
        <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
          <FilterDropdown />
        </Stack>

        <CustomerTable customers={sortedCustomers} loading={loading} />
      </Box>
    </Box>
  );
};
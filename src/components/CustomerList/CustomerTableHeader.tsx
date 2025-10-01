import { TableHead, TableRow, TableCell, Checkbox, TableSortLabel } from '@mui/material';
import type { SortConfig } from '../../types/customer';

interface CustomerTableHeaderProps {
  onSelectAll: (checked: boolean) => void;
  allSelected: boolean;
  indeterminate: boolean;
  sortConfig: SortConfig;
  onSort: (column: keyof SortConfig['column']) => void;
}

export const CustomerTableHeader = ({
  onSelectAll,
  allSelected,
  indeterminate,
  sortConfig,
  onSort
}: CustomerTableHeaderProps) => {
  const createSortHandler = (column: string) => () => {
    onSort(column as keyof SortConfig['column']);
  };

  return (
    <TableHead>
      <TableRow>
        <TableCell padding="checkbox" sx={{ position: 'sticky', top: 0, backgroundColor: '#F9FAFB', zIndex: 10 }}>
          <Checkbox
            indeterminate={indeterminate}
            checked={allSelected}
            onChange={(e) => onSelectAll(e.target.checked)}
          />
        </TableCell>
        <TableCell sx={{ position: 'sticky', top: 0, backgroundColor: '#F9FAFB', zIndex: 10 }}>
          <TableSortLabel
            active={sortConfig.column === 'name'}
            direction={sortConfig.column === 'name' ? sortConfig.direction : 'asc'}
            onClick={createSortHandler('name')}
          >
            Customer
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ position: 'sticky', top: 0, backgroundColor: '#F9FAFB', zIndex: 10 }}>
          <TableSortLabel
            active={sortConfig.column === 'score'}
            direction={sortConfig.column === 'score' ? sortConfig.direction : 'asc'}
            onClick={createSortHandler('score')}
          >
            Score
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ position: 'sticky', top: 0, backgroundColor: '#F9FAFB', zIndex: 10 }}>
          <TableSortLabel
            active={sortConfig.column === 'email'}
            direction={sortConfig.column === 'email' ? sortConfig.direction : 'asc'}
            onClick={createSortHandler('email')}
          >
            Email
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ position: 'sticky', top: 0, backgroundColor: '#F9FAFB', zIndex: 10 }}>
          <TableSortLabel
            active={sortConfig.column === 'lastMessageAt'}
            direction={sortConfig.column === 'lastMessageAt' ? sortConfig.direction : 'asc'}
            onClick={createSortHandler('lastMessageAt')}
          >
            Last message sent at
          </TableSortLabel>
        </TableCell>
        <TableCell sx={{ position: 'sticky', top: 0, backgroundColor: '#F9FAFB', zIndex: 10 }}>
          <TableSortLabel
            active={sortConfig.column === 'addedBy'}
            direction={sortConfig.column === 'addedBy' ? sortConfig.direction : 'asc'}
            onClick={createSortHandler('addedBy')}
          >
            Added by
          </TableSortLabel>
        </TableCell>
      </TableRow>
    </TableHead>
  );
};
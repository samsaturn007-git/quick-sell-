import { TableRow, TableCell, Checkbox, Avatar, Stack, Typography } from '@mui/material';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import type { Customer } from '../../types/customer';
import { formatDateTime } from '../../utils/formatters';

interface CustomerTableRowProps {
  customer: Customer;
  isSelected: boolean;
  onSelect: (id: number, checked: boolean) => void;
}

export const CustomerTableRow = ({ customer, isSelected, onSelect }: CustomerTableRowProps) => {
  return (
    <TableRow hover>
      <TableCell padding="checkbox">
        <Checkbox
          checked={isSelected}
          onChange={(e) => onSelect(customer.id, e.target.checked)}
        />
      </TableCell>
      <TableCell>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar src={customer.avatar} alt={customer.name} sx={{ width: 40, height: 40 }} />
          <Stack>
            <Typography variant="body2" sx={{ fontWeight: 500, color: '#111827' }}>
              {customer.name}
            </Typography>
            <Typography variant="caption" sx={{ color: '#6B7280' }}>
              {customer.phone}
            </Typography>
          </Stack>
        </Stack>
      </TableCell>
      <TableCell>
        <Typography variant="body2">{customer.score}</Typography>
      </TableCell>
      <TableCell>
        <Typography variant="body2">{customer.email}</Typography>
      </TableCell>
      <TableCell>
        <Typography variant="body2">{formatDateTime(customer.lastMessageAt)}</Typography>
      </TableCell>
      <TableCell>
        <Stack direction="row" spacing={1} alignItems="center">
          <Person2OutlinedIcon sx={{ fontSize: '16px', color: '#6B7280' }} />
          <Typography variant="body2">{customer.addedBy}</Typography>
        </Stack>
      </TableCell>
    </TableRow>
  );
};
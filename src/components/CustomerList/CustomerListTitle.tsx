import { Stack, Typography, Chip } from '@mui/material';

interface CustomerListTitleProps {
  count: number;
}

export const CustomerListTitle = ({ count }: CustomerListTitleProps) => {
  return (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
      <Typography variant="h5">All Customers</Typography>
      <Chip 
        label={count.toString()} 
        sx={{ 
          backgroundColor: '#D1FAE5', 
          color: '#065F46',
          fontWeight: 600
        }} 
      />
    </Stack>
  );
};
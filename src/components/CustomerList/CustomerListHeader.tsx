import { AppBar, Toolbar, Typography, Stack } from '@mui/material';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';

export const CustomerListHeader = () => {
  return (
    <AppBar position="static" color="default" elevation={0} sx={{ backgroundColor: '#FFFFFF', borderBottom: '1px solid #E5E7EB' }}>
      <Toolbar>
        <Stack direction="row" spacing={1} alignItems="center">
          <CheckCircleOutlinedIcon sx={{ color: '#10B981', fontSize: '28px' }} />
          <Typography variant="h6" sx={{ fontWeight: 600, color: '#111827' }}>
            DoubleTick
          </Typography>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};
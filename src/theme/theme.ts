import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#10B981', // Green color for logo and accents
      light: '#D1FAE5', // Light green for badge background
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#6B7280', // Gray for secondary text
      contrastText: '#ffffff'
    },
    text: {
      primary: '#111827', // Dark text for main content
      secondary: '#6B7280' // Gray text for secondary content
    },
    background: {
      default: '#FFFFFF',
      paper: '#F9FAFB' // Light gray for table header
    },
    divider: '#E5E7EB'
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      color: '#111827'
    },
    body2: {
      fontSize: '0.875rem',
      color: '#6B7280'
    }
  },
  components: {
    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: '#F9FAFB',
          fontWeight: 600,
          fontSize: '0.75rem',
          color: '#6B7280',
          textTransform: 'uppercase',
          borderBottom: '1px solid #E5E7EB'
        },
        body: {
          fontSize: '0.875rem',
          color: '#111827',
          borderBottom: '1px solid #F3F4F6'
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: '#F9FAFB'
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontSize: '0.75rem',
          fontWeight: 500,
          height: '20px'
        }
      }
    }
  }
});

export default theme;
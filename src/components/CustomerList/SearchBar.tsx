import { TextField, InputAdornment } from '@mui/material';
import ManageSearchOutlinedIcon from '@mui/icons-material/ManageSearchOutlined';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <TextField
      placeholder="Search Customers"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      size="small"
      sx={{ 
        width: '300px',
        '& .MuiOutlinedInput-root': {
          backgroundColor: '#FFFFFF'
        }
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <ManageSearchOutlinedIcon sx={{ color: '#6B7280' }} />
          </InputAdornment>
        ),
      }}
    />
  );
};
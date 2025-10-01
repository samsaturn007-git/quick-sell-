import { useState } from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';

const filterOptions = [
  { id: 'filter1', label: 'Filter 1' },
  { id: 'filter2', label: 'Filter 2' },
  { id: 'filter3', label: 'Filter 3' },
  { id: 'filter4', label: 'Filter 4' },
];

export const FilterDropdown = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<FilterAltOutlinedIcon />}
        onClick={handleClick}
        sx={{ 
          textTransform: 'none',
          color: '#111827',
          borderColor: '#E5E7EB',
          '&:hover': {
            borderColor: '#D1D5DB',
            backgroundColor: '#F9FAFB'
          }
        }}
      >
        Add Filters
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        {filterOptions.map((option) => (
          <MenuItem key={option.id} onClick={handleClose}>
            {option.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};
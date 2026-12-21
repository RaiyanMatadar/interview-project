import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import IconButton from '@mui/material/IconButton';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

export default function SearchBar({ searchQuery, onSearchChange, sortBy, onSortChange }) {
  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      justifyContent="space-between"
      alignItems={{ sm: 'center' }}
      sx={{ mb: 3 }}
    >
      <TextField
        id="user-search"
        size="small"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by name, email, or phone..."
        aria-label="Search users by name, email, or phone"
        sx={{ width: { xs: '100%', sm: 360 } }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" color="action" />
              </InputAdornment>
            ),
            endAdornment: searchQuery ? (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  aria-label="Clear search"
                  onClick={() => onSearchChange('')}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ) : null,
          },
        }}
      />

      <FormControl size="small" sx={{ minWidth: 170 }}>
        <InputLabel id="user-sort-label">Sort by</InputLabel>
        <Select
          labelId="user-sort-label"
          id="user-sort"
          value={sortBy}
          label="Sort by"
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="newest">Newest first</MenuItem>
          <MenuItem value="name">Name (A–Z)</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  );
}

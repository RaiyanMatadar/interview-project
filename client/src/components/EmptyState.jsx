import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import SearchOffIcon from '@mui/icons-material/SearchOff';
import GroupAddIcon from '@mui/icons-material/GroupAdd';

export default function EmptyState({ hasSearch, onClearSearch, onAddUser }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        maxWidth: 420,
        mx: 'auto',
        my: 6,
        p: 5,
        textAlign: 'center',
      }}
    >
      <Box sx={{ color: 'text.secondary', mb: 1.5 }}>
        {hasSearch ? <SearchOffIcon fontSize="large" /> : <GroupAddIcon fontSize="large" />}
      </Box>

      <Typography variant="h6" fontWeight={600}>
        {hasSearch ? 'No matching users' : 'No users yet'}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        {hasSearch
          ? 'No users match your search. Try a different name, email, or phone number.'
          : 'Get started by adding your first user to the directory.'}
      </Typography>

      {hasSearch ? (
        <Button variant="outlined" onClick={onClearSearch}>
          Clear Search
        </Button>
      ) : (
        <Button variant="contained" onClick={onAddUser}>
          Add User
        </Button>
      )}
    </Paper>
  );
}

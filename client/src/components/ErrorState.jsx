import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

export default function ErrorState({ onRetry }) {
  return (
    <Box sx={{ maxWidth: 460, mx: 'auto', my: 6 }}>
      <Alert
        severity="error"
        variant="outlined"
        action={
          <Button color="error" size="small" variant="outlined" onClick={onRetry}>
            Retry
          </Button>
        }
      >
        <AlertTitle>Unable to load users</AlertTitle>
        Something went wrong. Please try again later.
      </Alert>
    </Box>
  );
}

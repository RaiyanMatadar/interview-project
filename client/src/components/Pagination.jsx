import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import MuiPagination from '@mui/material/Pagination';

export default function Pagination({ currentPage, totalPages, totalItems, pageSize, onPageChange }) {
  if (totalPages <= 1) return null;

  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      justifyContent="space-between"
      alignItems="center"
      sx={{ mt: 4, pt: 3, borderTop: 1, borderColor: 'divider' }}
    >
      <Typography variant="body2" color="text.secondary">
        Showing <strong>{startItem}</strong>–<strong>{endItem}</strong> of{' '}
        <strong>{totalItems}</strong> users
      </Typography>

      <MuiPagination
        count={totalPages}
        page={currentPage}
        onChange={(_event, page) => onPageChange(page)}
        color="primary"
        shape="rounded"
      />
    </Stack>
  );
}

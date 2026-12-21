import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import MuiSkeleton from '@mui/material/Skeleton';

export default function Skeleton({ count = 8 }) {
  const placeholders = Array.from({ length: count });

  return (
    <Grid container spacing={2.5} aria-label="Loading users" aria-busy="true">
      {placeholders.map((_, index) => (
        <Grid key={index} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <Card variant="outlined">
            <CardContent>
              <Stack direction="row" spacing={1.5} alignItems="center">
                <MuiSkeleton variant="circular" width={40} height={40} />
                <div style={{ flex: 1 }}>
                  <MuiSkeleton variant="text" width="75%" height={24} />
                  <MuiSkeleton variant="text" width="50%" height={18} />
                </div>
              </Stack>

              <Stack spacing={1} sx={{ mt: 2.5 }}>
                <MuiSkeleton variant="text" width="90%" height={20} />
                <MuiSkeleton variant="text" width="65%" height={20} />
              </Stack>

              <Stack direction="row" spacing={1} justifyContent="flex-end" sx={{ mt: 2 }}>
                <MuiSkeleton variant="circular" width={28} height={28} />
                <MuiSkeleton variant="circular" width={28} height={28} />
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

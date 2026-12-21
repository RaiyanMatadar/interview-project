import { createTheme } from '@mui/material/styles';
import { indigo } from '@mui/material/colors';

export function createAppTheme(mode) {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: indigo,
      background: {
        default: isDark ? '#0f172a' : '#f8fafc',
        paper: isDark ? '#1e293b' : '#ffffff',
      },
    },
    shape: {
      borderRadius: 12,
    },
  });
}

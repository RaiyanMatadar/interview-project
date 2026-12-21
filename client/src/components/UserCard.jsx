import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const AVATAR_COLORS = ['#4f46e5', '#0284c7', '#059669', '#d97706', '#e11d48', '#7c3aed'];

function getInitials(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

function getAvatarColor(name) {
  let total = 0;
  for (let i = 0; i < name.length; i += 1) {
    total += name.charCodeAt(i);
  }
  return AVATAR_COLORS[total % AVATAR_COLORS.length];
}

function formatDate(dateString) {
  if (!dateString) return '—';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString));
}

export default function UserCard({ user, onEdit, onDelete, isDisabled }) {
  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardContent>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar sx={{ bgcolor: getAvatarColor(user.name), fontWeight: 600 }}>
            {getInitials(user.name)}
          </Avatar>
          <div style={{ minWidth: 0, flex: 1 }}>
            <Typography variant="subtitle1" fontWeight={600} noWrap title={user.name}>
              {user.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Added {formatDate(user.createdAt)}
            </Typography>
          </div>
        </Stack>

        <Stack spacing={1} sx={{ mt: 2.5 }}>
          <Stack direction="row" spacing={1} alignItems="center">
            <EmailIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary" noWrap title={user.email}>
              {user.email}
            </Typography>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <PhoneIcon fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary" noWrap title={user.phone}>
              {user.phone}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>

      <div>
        <Divider />
        <CardActions sx={{ justifyContent: 'flex-end', px: 1.5, py: 1 }}>
          <Tooltip title="Edit">
            <span>
              <IconButton
                size="small"
                onClick={() => onEdit(user)}
                disabled={isDisabled}
                aria-label={`Edit ${user.name}`}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>

          <Tooltip title="Delete">
            <span>
              <IconButton
                size="small"
                color="error"
                onClick={() => onDelete(user)}
                disabled={isDisabled}
                aria-label={`Delete ${user.name}`}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </CardActions>
      </div>
    </Card>
  );
}

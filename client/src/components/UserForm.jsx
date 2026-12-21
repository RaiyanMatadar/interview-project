import { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_PATTERN = /^[0-9+\-\s()]+$/;

function validateForm({ name, email, phone }) {
  const errors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedPhone = phone.trim();

  if (!trimmedName) {
    errors.name = 'Name is required';
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else if (trimmedName.length > 50) {
    errors.name = 'Name must be at most 50 characters';
  }

  if (!trimmedEmail) {
    errors.email = 'Email is required';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Enter a valid email';
  }

  const digitsOnly = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone) {
    errors.phone = 'Phone is required';
  } else if (!PHONE_CHARS_PATTERN.test(trimmedPhone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number (7–15 digits)';
  }

  return errors;
}

export default function UserForm({ user, onSubmit, onClose, isSubmitting }) {
  const isEditing = Boolean(user);
  const [formData, setFormData] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    phone: user ? user.phone : '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setFormData({
      name: user ? user.name : '',
      email: user ? user.email : '',
      phone: user ? user.phone : '',
    });
    setFieldErrors({});
    setFormError('');
  }, [user]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (formError) {
      setFormError('');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const clientErrors = validateForm(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    try {
      await onSubmit({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
      });
      onClose();
    } catch (error) {
      if (error.errors && typeof error.errors === 'object') {
        setFieldErrors(error.errors);
      } else {
        setFormError(error.message || 'Something went wrong.');
      }
    }
  }

  let submitLabel = 'Create User';
  if (isEditing) {
    submitLabel = 'Save Changes';
  }
  if (isSubmitting) {
    submitLabel = 'Saving...';
  }

  return (
    <Dialog
      open
      onClose={() => {
        if (!isSubmitting) onClose();
      }}
      fullWidth
      maxWidth="xs"
    >
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle>{isEditing ? 'Edit User' : 'Add User'}</DialogTitle>

        <DialogContent>
          {formError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {formError}
            </Alert>
          )}

          <TextField
            id="field-name"
            name="name"
            label="Name"
            placeholder="Jane Doe"
            value={formData.name}
            onChange={handleChange}
            error={Boolean(fieldErrors.name)}
            helperText={fieldErrors.name}
            disabled={isSubmitting}
            autoFocus
            fullWidth
            margin="normal"
          />

          <TextField
            id="field-email"
            name="email"
            type="email"
            label="Email"
            placeholder="jane@example.com"
            value={formData.email}
            onChange={handleChange}
            error={Boolean(fieldErrors.email)}
            helperText={fieldErrors.email}
            disabled={isSubmitting}
            fullWidth
            margin="normal"
          />

          <TextField
            id="field-phone"
            name="phone"
            type="tel"
            label="Phone"
            placeholder="+1 (555) 123-4567"
            value={formData.phone}
            onChange={handleChange}
            error={Boolean(fieldErrors.phone)}
            helperText={fieldErrors.phone}
            disabled={isSubmitting}
            fullWidth
            margin="normal"
          />
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            {submitLabel}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

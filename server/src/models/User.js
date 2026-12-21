import mongoose from 'mongoose';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHARS_PATTERN = /^[0-9+\-\s()]+$/;

function isValidEmail(value) {
  return EMAIL_PATTERN.test(value);
}

function isValidPhone(value) {
  if (!PHONE_CHARS_PATTERN.test(value)) {
    return false;
  }
  const digitsOnly = value.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 15;
}

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [50, 'Name must be at most 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      unique: true,
      validate: {
        validator: isValidEmail,
        message: 'Enter a valid email',
      },
    },
    phone: {
      type: String,
      required: [true, 'Phone is required'],
      trim: true,
      validate: {
        validator: isValidPhone,
        message: 'Enter a valid phone number (7–15 digits)',
      },
    },
  },
  {
    timestamps: true,
    bufferCommands: false,
    toJSON: {
      transform(_doc, returnedObject) {
        returnedObject.id = returnedObject._id.toString();
        delete returnedObject._id;
        delete returnedObject.__v;
        return returnedObject;
      },
    },
  }
);

const User = mongoose.model('User', userSchema);

export default User;

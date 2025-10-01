import mongoose, { Document, Types } from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String, 
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters long'],
    maxlength: [50, 'Name cannot exceed 50 characters'],
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true,
    minLength: [5, 'Email must be at least 5 characters long'],
    maxLength: [255, 'Email cannot exceed 255 characters'],
    validate: {
      validator: (value: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value);
      },
      message: 'Please provide a valid email address',
    },
  },
  password: {
    type: String, 
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters long']
  }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

export interface UserDocument extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

export default User;

// Example usage :
// { name: "Alice", email: "alice@example.com", password: "password123" }
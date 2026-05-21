const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const addresses = [
  {
    label: {
      type: String,
      enum: ['home', 'work', 'other'],
    },
    addressText: String,
    isDefault: Boolean,
  },
];
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      uppercase: true,
      minlength: 3,
      trim: true,
    },
    mobile: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'please fill a valid email address',
      ],
    },
    emailConsent: {
      type: Boolean,
      default: false,
    },
    password: String,
    gender: {
      type: String,
      enum: ['male', 'female'],
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    address: addresses,

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

userSchema.pre('save', async function (next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 12);
  }
});
userSchema.methods.correctPassword = async function (inputpassword) {
  return await bcrypt.compare(inputpassword, this.password);
};

module.exports = mongoose.model('user', userSchema);

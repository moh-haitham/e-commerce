const mongoose = require('mongoose');

const testomonialSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user',
      required: true,
    },
    Comment: String,
    stars: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'refused'],
      default: 'pending',
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model('testomonial', testomonialSchema);

  const mongoose = require('mongoose');

  const orderSchema = new mongoose.Schema(
    {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true,
      },
      products: [
        {
          productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'product',
            required: true,
          },
          name: String,
          price: Number,
          quantity: Number,
        },
      ],
      address: String,
      phoneNumber: String,
      totalprice: { type: Number, default: 0 },
      status: {
        type: String,
        enum: [
          'pending',
          'preparing',
          'shipped',
          'refused',
          'received',
          'cancelled',
          'returned',
        ],
        default: 'pending',
      },
      orderedAt: {
        type: Date,
        default: Date.now,
      },
    },
    { timestamps: true },
  );

  module.exports = mongoose.model('order', orderSchema);

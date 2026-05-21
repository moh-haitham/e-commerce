const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'product',
    required: true,
  },
  price: Number,
  quantity: { type: Number, default: 1 },
  isPriceChanged: { type: Boolean, default: false },
  itemTotal: Number,
});

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'user',
      required: false,
    },
    cartId: {
      type: String,
      required: false,
    },
    cartItems: [cartItemSchema],
    totalPrice: { type: Number, default: 0 },
  },
  { timestamps: true },
);

cartSchema.pre('validate', function () {
  if (!this.userId && !this.cartId) {
    throw new Error('Cart must have either a userId or a cartId');
  }
});

cartSchema.pre('save', function () {
  let total = 0;

  if (this.cartItems && this.cartItems.length > 0) {
    this.cartItems.forEach((item) => {
      item.itemTotal = item.price * item.quantity;
      total += item.itemTotal;
    });
  }

  this.totalPrice = total;
});

module.exports = mongoose.model('cart', cartSchema);

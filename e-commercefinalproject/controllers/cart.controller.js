const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const catchAsync = require('../utilites/catchAsync.uti');
const getCartIdentifier = (req) => {
  return req.user?._id
    ? { userId: req.user._id } 
        : { cartId: req.headers['x-cart-id'] || 'none' }; 
};

exports.addCart = catchAsync(async (req, res, next) => {
  const { productsInput } = req.body;
  const filter = getCartIdentifier(req);

  let cart = await Cart.findOne(filter);

  if (!cart) {
    cart = new Cart({
      ...filter,
      cartId:
        filter.cartId && filter.cartId !== 'none'
          ? filter.cartId
          : require('crypto').randomBytes(16).toString('hex'),
      cartItems: [],
    });
  }

  for (const item of productsInput) {
    const myProduct = await Product.findById(item.productId);
    if (!myProduct) continue;

    const itemIndex = cart.cartItems.findIndex(
      (p) => p.productId.toString() === item.productId,
    );
    if (itemIndex > -1) {
      cart.cartItems[itemIndex].quantity += Number(item.quantity);
      cart.cartItems[itemIndex].price = myProduct.price;
    } else {
      cart.cartItems.push({
        productId: item.productId,
        quantity: Number(item.quantity),
        price: myProduct.price,
      });
    }
  }
  await cart.save();
  res.status(201).json({ message: 'Cart updated', data: cart });
});
exports.getCart = catchAsync(async (req, res, next) => {
  const filter = getCartIdentifier(req);
  if (!filter.userId && (!filter.cartId || filter.cartId === 'none')) {
    return res.status(200).json({ data: [] });
  }

  const cart = await Cart.findOne(filter).populate('cartItems.productId');
  if (!cart) return res.status(200).json({ data: [] });

  res.status(200).json({ data: cart });
});
exports.updateCartItem = catchAsync(async (req, res, next) => {
  const { count } = req.body;
  const { productId } = req.params;
  const filter = getCartIdentifier(req);

  const cart = await Cart.findOne(filter);
  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  const itemIndex = cart.cartItems.findIndex(
    (item) => item.productId.toString() === productId,
  );
  if (itemIndex > -1) {
    cart.cartItems[itemIndex].quantity = count;
  }

  await cart.save();
  res.status(200).json({ message: 'Updated', data: cart });
});
exports.removeItemFromCart = catchAsync(async (req, res, next) => {
  const { productId } = req.params;
  const filter = getCartIdentifier(req);
  const cart = await Cart.findOne(filter);

  if (!cart) return res.status(404).json({ message: 'Cart not found' });

  cart.cartItems = cart.cartItems.filter(
    (item) => item.productId.toString() !== productId,
  );
  await cart.save();
  res.status(200).json({ message: 'Removed', data: cart });
});
exports.mergeCart = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const guestCartId = req.headers['x-cart-id'];

  if (!guestCartId) return res.status(400).json({ message: 'No guest cart' });

  const guestCart = await Cart.findOne({ cartId: guestCartId });
  let userCart = await Cart.findOne({ userId });

  if (!userCart) userCart = new Cart({ userId, cartItems: [] });

  if (guestCart) {
    guestCart.cartItems.forEach((gItem) => {
      const uItem = userCart.cartItems.find(
        (i) => i.productId.toString() === gItem.productId.toString(),
      );
      if (uItem) uItem.quantity += gItem.quantity;
      else userCart.cartItems.push(gItem);
    });
    await guestCart.deleteOne();
  }

  await userCart.save();
  res.status(200).json({ message: 'Merged', data: userCart });
});

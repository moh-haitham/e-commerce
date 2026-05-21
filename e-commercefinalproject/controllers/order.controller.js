const Order = require('../models/order.model');
const Cart = require('../models/cart.model');
const Product = require('../models/product.model');
const User = require('../models/user.model');
const catchAsync = require('../utilites/catchAsync.uti');

exports.addOrder = catchAsync(async (req, res, next) => {
  const userId = req.user._id;

  const cart = await Cart.findOne({ userId });
  if (!cart || cart.cartItems.length === 0) {
    return res.status(400).json({ message: 'empty cart' });
  }

  const user = await User.findById(userId);
  const finalAddress = req.body.address || user.address;
  const finalPhone = req.body.phoneNumber || user.mobile;

  if (!finalAddress || !finalPhone) {
    return res
      .status(400)
      .json({ message: 'please write address or phone number' });
  }

  let calculatedTotal = 0;
  const orderProducts = [];

  for (const item of cart.cartItems) {
    const productDoc = await Product.findById(item.productId);

    if (!productDoc || productDoc.stock < item.quantity) {
      return res.status(400).json({
        message: `the quantity required for ${productDoc ? productDoc.name : 'product not found'} unavailable`,
      });
    }

    calculatedTotal += item.price * item.quantity;

    orderProducts.push({
      productId: productDoc._id,
      name: productDoc.name,
      price: item.price,
      quantity: item.quantity,
    });

    productDoc.stock -= item.quantity;
    await productDoc.save();
  }

  const newOrder = new Order({
    userId,
    products: orderProducts,
    address: finalAddress,
    phoneNumber: finalPhone,
    totalprice: calculatedTotal,
    status: 'pending',
  });

  await newOrder.save();

  await Cart.findOneAndDelete({ userId });

  res.status(201).json({
    message: 'order successfully created and cart cleared',
    data: newOrder,
  });
});

exports.updateOrderStatusAdmin = catchAsync(async (req, res, next) => {
  const { orderId } = req.params;
  const { status } = req.body;

  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: 'Order not found' });

    const finalStatuses = ['cancelled', 'returned'];
  if (finalStatuses.includes(order.status)) {
    return res.status(400).json({
      message: `Order is already ${order.status} and cannot be modified.`,
    });
  }

  
  if (status === 'returned') {
    for (const item of order.products) {
      await Product.findByIdAndUpdate(item.productId, {
        $inc: { stock: item.quantity },
      });
    }
  }

  
  order.status = status;
  await order.save();

  res.status(200).json({
    message: `Order status updated to ${status}`,
    data: order,
  });
});
exports.cancelOrderUser = catchAsync(async (req, res, next) => {
  const { orderId } = req.params;
  const userId = req.user._id;

  const order = await Order.findOne({ _id: orderId, userId });

  if (!order) return res.status(404).json({ message: 'Order not found' });

  const allowedStatus = ['pending', 'preparing'];
  if (!allowedStatus.includes(order.status)) {
    return res.status(400).json({
      message: `Cannot cancel order because it is already ${order.status}`,
    });
  }

  for (const item of order.products) {
    await Product.findByIdAndUpdate(item.productId, {
      $inc: { stock: item.quantity },
    });
  }

  order.status = 'cancelled';
  await order.save();

  res.status(200).json({
    message: 'Order has been cancelled successfully',
    data: order,
  });
});

exports.getUserOrders = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const orders = await Order.find({ userId }).sort({ orderedAt: -1 });

  res.status(200).json({
    message: 'User orders retrieved successfully',
    data: orders,
  });
});

exports.getAllOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find()
    .populate('userId', 'name email mobile')
    .sort({ orderedAt: -1 });

  res.status(200).json({
    message: 'All orders retrieved successfully (Admin Access)',
    data: orders,
  });
});

const Order = require('../models/order.model');
const catchAsync = require('../utilites/catchAsync.uti');

exports.getOrderSalesReport = catchAsync(async (req, res, next) => {
  const { startDate, endDate } = req.query;

  const matchStage = {
    status: { $nin: ['cancelled', 'refused', 'returned'] },
  };
  if (startDate || endDate) {
    matchStage.orderedAt = {};
    if (startDate) matchStage.orderedAt.$gte = new Date(startDate);
    if (endDate) matchStage.orderedAt.$lte = new Date(endDate);
  }

  const reportSummary = await Order.aggregate([
    { $match: matchStage },

    {
      $lookup: {
        from: 'users',
        localField: 'userId',
        foreignField: '_id',
        as: 'customerDetails',
      },
    },
    { $unwind: '$customerDetails' },

    { $unwind: '$products' },

    {
      $facet: {
        overallStats: [
          {
            $group: {
              _id: null,
              totalRevenue: { $sum: '$totalprice' },
              totalQuantitySold: { $sum: '$products.quantity' },
              totalOrdersCount: { $addToSet: '$_id' },
            },
          },
          {
            $addFields: {
              totalOrdersCount: { $size: '$totalOrdersCount' },
            },
          },
        ],

        topProducts: [
          {
            $group: {
              _id: '$products.productId',
              name: { $first: '$products.name' },
              totalRevenue: {
                $sum: { $multiply: ['$products.price', '$products.quantity'] },
              },
              totalSold: { $sum: '$products.quantity' },
            },
          },
          { $sort: { totalSold: -1 } },
          { $limit: 5 },
        ],

        topCustomers: [
          {
            $group: {
              _id: '$customerDetails._id',
              name: { $first: '$customerDetails.name' },
              email: { $first: '$customerDetails.email' },
              totalSpent: { $sum: '$totalprice' },
              totalOrders: { $addToSet: '$_id' },
            },
          },
          {
            $addFields: {
              totalOrders: { $size: '$totalOrders' },
            },
          },
          { $sort: { totalSpent: -1 } },
          { $limit: 5 },
        ],

        monthlySales: [
          {
            $group: {
              _id: {
                year: { $year: '$orderedAt' },
                month: { $month: '$orderedAt' },
              },
              revenue: { $sum: '$totalprice' },
              ordersCount: { $addToSet: '$_id' },
            },
          },
          {
            $addFields: {
              ordersCount: { $size: '$ordersCount' },
            },
          },
          { $sort: { '_id.year': 1, '_id.month': 1 } },
        ],
      },
    },
  ]);

  res.status(200).json({
    message: `Sales report generated successfully (excluding cancelled/refused orders)`,
    data: reportSummary[0] || {
      overallStats: [],
      topProducts: [],
      topCustomers: [],
      monthlySales: [],
    },
  });
});

const express = require('express');
const router = express.Router();
const {
  getAllOrders,
  getUserOrders,
  addOrder,
  cancelOrderUser,
  updateOrderStatusAdmin,
} = require('../controllers/order.controller');

const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');

router.get('/myorders', authanticate, authorized('user'), getUserOrders);
router.post('/', authanticate, authorized('user'), addOrder);
router.patch(
  '/cancel/:orderId',
  authanticate,
  authorized('user'),
  cancelOrderUser,
);

router.get('/admin/all', authanticate, authorized('admin'), getAllOrders);

router.patch(
  '/admin/status/:orderId',
  authanticate,
  authorized('admin'),
  updateOrderStatusAdmin,
);

module.exports = router;

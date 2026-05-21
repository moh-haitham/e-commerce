const express = require('express');
const router = express.Router();
const {
  getCart,
  addCart,
  updateCartItem,
  removeItemFromCart,
  mergeCart,
} = require('../controllers/cart.controller');
const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');
router.get('/', getCart);
router.post('/', addCart);
router.put('/:productId', updateCartItem); 
router.delete('/:productId', removeItemFromCart); 

router.post('/merge', authanticate, authorized('user'), mergeCart);

module.exports = router;

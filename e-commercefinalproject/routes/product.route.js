const express = require('express');
const path = require('path');
const router = express.Router();
const {
  createProductWithImages,
  getProduct,
  updateProduct,
  softDeleteProduct,
  getProductDetails,
  getRelatedProducts,
  getHomeData,
} = require('../controllers/product.controller');

const { upload } = require('../middelwares/upload.middelware');
const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');
router.use('/uploads', express.static(path.join(__dirname, '../uploads')));
router.get('/', getProduct);
router.get('/home-collections', getHomeData);
router.get('/details/:slug', getProductDetails);

router.get('/related', getRelatedProducts);
router.post(
  '/',
  authanticate,
  authorized('admin'),
  upload.array('images', 5),
  createProductWithImages,
);

router.put(
  '/:id',
  authanticate,
  authorized('admin'),
  upload.array('images', 5), 
  updateProduct,
);

router.delete('/:id', authanticate, authorized('admin'), softDeleteProduct);

module.exports = router;

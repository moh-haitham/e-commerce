const express = require('express');
const router = express.Router();
const {
  getSupCategories,
  addsupCategory,
  updateSupCategory,
  softDeleteSupCategory,
  getSubCategoriesByCategoryId,
} = require('../controllers/subcategory.controller');

const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');

router.get('/', getSupCategories);
router.get('/category/:categoryId', getSubCategoriesByCategoryId);

router.post('/', authanticate, authorized('admin'), addsupCategory);

router.put('/:id', authanticate, authorized('admin'), updateSupCategory);

router.delete('/:id', authanticate, authorized('admin'), softDeleteSupCategory);

module.exports = router;

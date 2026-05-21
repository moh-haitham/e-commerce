const express = require('express');
const router = express.Router();
const {
  addCategory,
  getCategories,
  updateCategory,
  softDeleteCategory,
} = require('../controllers/category.controller');

const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');

router.get('/', getCategories);

router.post('/', authanticate, authorized('admin'), addCategory);

router.put('/:id', authanticate, authorized('admin'), updateCategory);

router.delete('/:id', authanticate, authorized('admin'), softDeleteCategory);

module.exports = router;

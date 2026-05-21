const express = require('express');
const router = express.Router();
const {
  addUser,
  getUsers,
  updateMe,
  updateUserStatus,
  removeAddress,
  addAddress,
  updateAddress,
  getMe
} = require('../controllers/user.controller');

const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');

router.get('/', authanticate, authorized('admin'), getUsers);
router.post('/', addUser('user'));
router.post(
  '/createadmin',
  authanticate,
  authorized('admin'),
  addUser('admin'),
);
router.put('/update', authanticate, updateMe);
router.get('/me', authanticate, getMe);
router.put('/:id', authanticate, authorized('admin'), updateUserStatus);
router.post('/address', authanticate, addAddress);
router.delete('/address/:addressId', authanticate, removeAddress);
router.put('/address/:addressId', authanticate, updateAddress);
module.exports = router;

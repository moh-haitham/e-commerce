const express = require('express');
const router = express.Router();
const {
  addTestimonial,
  updateTestimonialStatus,
  deleteTestimonial,
  getApprovedTestimonials,
  getAllTestimonialsAdmin,
  getPendingTestimonials,
} = require('../controllers/testimonial.controller');

const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');

router.get('/', getApprovedTestimonials);

router.post('/', authanticate, authorized('user'), addTestimonial);

router.put('/:id', authanticate, authorized('admin'), updateTestimonialStatus);

router.delete('/:id', authanticate, authorized('admin'), deleteTestimonial);

router.get(
  '/admin/pending', 
  authanticate, 
  authorized('admin'), 
  getPendingTestimonials
);

router.get(
  '/admin/all', 
  authanticate, 
  authorized('admin'), 
  getAllTestimonialsAdmin
);
module.exports = router;

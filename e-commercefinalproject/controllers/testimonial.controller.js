const Testimonial = require('../models/testimonial.model');
const catchAsync = require('../utilites/catchAsync.uti');
exports.addTestimonial = catchAsync(async (req, res, next) => {
  const { comment, stars } = req.body;
  const userId = req.user._id;

  const newTestimonial = new Testimonial({
    userId,
    comment,
    stars,
  });

  await newTestimonial.save();
  res.status(201).json({
    message: 'Review submitted successfully, waiting for admin approval',
  });
});
exports.updateTestimonialStatus = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['approved', 'refused', 'pending'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({
      message: 'Invalid status. Allowed values: approved, refused, pending',
    });
  }

  const isApproved = status === 'approved';

  const updatedTestimonial = await Testimonial.findByIdAndUpdate(
    id,
    { status, isApproved },
    { new: true, runValidators: true },
  );

  if (!updatedTestimonial) {
    return res.status(404).json({ message: 'Testimonial not found' });
  }

  res.status(200).json({
    message: `Testimonial status updated to ${status}`,
    data: updatedTestimonial,
  });
});
exports.deleteTestimonial = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const deleted = await Testimonial.findByIdAndDelete(id);

  if (!deleted) {
    return res
      .status(404)
      .json({ message: 'Testimonial not found for deletion' });
  }

  res
    .status(200)
    .json({ message: 'Testimonial deleted successfully from database' });
});
exports.getApprovedTestimonials = catchAsync(async (req, res, next) => {
  const reviews = await Testimonial.find({ status: 'approved' }).populate(
    'userId',
    'name',
  );
  res.status(200).json({
    message: 'Approved testimonials retrieved successfully',
    data: reviews,
  });
});
exports.getPendingTestimonials = catchAsync(async (req, res, next) => {
  const pendingReviews = await Testimonial.find({ status: 'pending' }).populate(
    'userId',
    'name email',
  );

  res.status(200).json({
    message: 'Pending testimonials list for admin moderation',
    results: pendingReviews.length,
    data: pendingReviews,
  });
});
exports.getAllTestimonialsAdmin = catchAsync(async (req, res, next) => {
  const allReviews = await Testimonial.find()
    .populate('userId', 'name email')
    .sort({ createdAt: -1 });

  res.status(200).json({
    message: 'All testimonials list retrieved for admin review',
    results: allReviews.length,
    data: allReviews,
  });
});

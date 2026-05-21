const User = require('../models/user.model');
const catchAsync = require('../utilites/catchAsync.uti');


exports.addUser = (role) => {
  return catchAsync(async (req, res, next) => {
    const { name, mobile, email, gender, address, password, isActive } =
      req.body;

    const existingUser = await User.findOne({ $or: [{ email }, { mobile }] });
    if (existingUser) {
      return res.status(400).json({
        message: 'User already exists with this email or mobile',
      });
    }

    const myUser = await User.create({
      name,
      mobile,
      email,
      gender,
      role,
      address,
      password,
      isActive,
    });

    myUser.password = undefined;
    res.status(201).json({ message: 'User added successfully', data: myUser });
  });
};


exports.getUsers = catchAsync(async (req, res, next) => {
  const users = await User.find().select('-password');
  res.status(200).json({ message: 'User list retrieved', data: users });
});


exports.updateMe = catchAsync(async (req, res, next) => {

  const userId = req.user._id;


  const { name, gender, mobile } = req.body;

  const updatedUser = await User.findByIdAndUpdate(
    userId,
    { name, gender, mobile },
    { new: true, runValidators: true },
  ).select('-password');

  if (!updatedUser) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.status(200).json({
    message: 'Profile updated successfully',
    data: updatedUser,
  });
});
exports.updateAddress = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const { addressId } = req.params;
  const { label, addressText, isDefault } = req.body;


  const user = await User.findOneAndUpdate(
    { _id: userId, 'address._id': addressId },
    {
      $set: {
        'address.$.label': label,
        'address.$.addressText': addressText,
        'address.$.isDefault': isDefault,
      },
    },
    { new: true, runValidators: true },
  );

  if (!user) {
    return res.status(404).json({ message: 'Address not found' });
  }

  res.status(200).json({
    message: 'Address updated successfully',
    data: user.address,
  });
});



exports.updateUserStatus = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const { role, isActive } = req.body;


  if (role === undefined && isActive === undefined) {
    return res.status(400).json({
      message: 'Please provide role or isActive status to update'
    });
  }

  const updateFields = {};
  if (role !== undefined) updateFields.role = role;
  if (isActive !== undefined) updateFields.isActive = isActive;

  const updatedUser = await User.findByIdAndUpdate(
    id,
    updateFields,
    { new: true, runValidators: true }
  ).select('-password');

  if (!updatedUser) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.status(200).json({
    message: 'User status/role updated successfully',
    data: updatedUser,
  });
});
exports.addAddress = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const { label, addressText, isDefault } = req.body;

  const user = await User.findByIdAndUpdate(
    userId,
    {
      $push: { address: { label, addressText, isDefault } },
    },
    { new: true, runValidators: true },
  );

  res
    .status(200)
    .json({ message: 'Address added successfully', data: user.address });
});
exports.removeAddress = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const { addressId } = req.params;

  const user = await User.findByIdAndUpdate(
    userId,
    {
      $pull: { address: { _id: addressId } },
    },
    { new: true },
  );

  res
    .status(200)
    .json({ message: 'Address removed successfully', data: user.address });
});

exports.getMe = catchAsync(async (req, res, next) => {
  const userId = req.user._id;
  const user = await User.findById(userId).select('-password');

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.status(200).json({ message: 'User profile retrieved', data: user });
});
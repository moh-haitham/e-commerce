const User = require('../models/user.model');
const jwt = require('jsonwebtoken');
const catchAsync = require('../utilites/catchAsync.uti');

const signToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role, name: user.name, mobile: user.mobile },
    process.env.SECRET_KEY,
    { expiresIn: process.env.JWT_EXPIRES_IN },
  );
};

exports.login = catchAsync(async (req, res, next) => {
  const { loginIdentifier, password } = req.body;

  const myUser = await User.findOne({
    $or: [{ email: loginIdentifier }, { mobile: loginIdentifier }],
  });


  if (myUser && (await myUser.correctPassword(password))) {
    const token = signToken(myUser);

    return res.status(200).json({
      message: 'login successful',
      token: token, 
      data: myUser,
    });
  }

  res.status(401).json({
    message: 'error',
    error: 'invalid credentials',
  });
});

exports.signup = catchAsync(async (req, res, next) => {
  const { name, email, password, mobile, gender } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      status: 'fail',
      message: 'Email already in use',
    });
  }

  const newUser = await User.create({
    name,
    email,
    password,
    mobile,
    gender,
  });

  const token = signToken(newUser);

  res.status(201).json({
    status: 'success',
    message: 'User created successfully',
    token,
    data: newUser,
  });
});

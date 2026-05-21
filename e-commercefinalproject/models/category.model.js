const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const categorySchem = new mongoose.Schema({
  title: { type: String, required: true },
  isDeleted: {
    type: Boolean,
    default: false,
  },
  isActive: {
    type: Boolean,
      default:true
  },
});


module.exports =mongoose.model('category',categorySchem)
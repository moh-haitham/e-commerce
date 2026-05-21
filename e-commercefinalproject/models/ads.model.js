const mongoose = require('mongoose');
const adSchema = new mongoose.Schema({
  title: { type: String, required: true },
  imageUrl: { type: String, required: true },
  priority: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false },
  deletedAt: { type: Date, default: null },
});
adSchema.pre('find', function () {
  this.where({ isDeleted: false });
});

adSchema.pre('findOne', function () {
  this.where({ isDeleted: false });
});


module.exports=mongoose.model('ads',adSchema);

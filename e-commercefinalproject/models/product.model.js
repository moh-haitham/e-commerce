const mongoose = require('mongoose');
const slugify = require('slugify');
const subcategoryModel = require('./subcategory.model');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    slug: { type: String, lowercase: true },
    description: {
      type: String,
      required: true,
    },
    price: Number,
    images: [{ type: String }],
    stock: Number,
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'category',
      required: true,
    },
    subcategoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'subcategory',
      required: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

  productSchema.pre('save', function () {
  if (this.isModified('name')) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  } 
  
});

module.exports = mongoose.model('product', productSchema);

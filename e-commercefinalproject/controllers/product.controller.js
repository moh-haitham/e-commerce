const Product = require('../models/product.model');
const Category = require('../models/category.model');
const supCategory = require('../models/subcategory.model');
const catchAsync = require('../utilites/catchAsync.uti');
const cache = require('../utilites/memoryCache.uti');

const PRODUCT_CACHE_KEY = 'productsList';
exports.getProduct = catchAsync(async (req, res, next) => {
  const { category } = req.query;
  const cacheKey = category ? `products_${category}` : PRODUCT_CACHE_KEY;

  const cachedProducts = cache.get(cacheKey);
  if (cachedProducts) {
    return res.status(200).json({
      message: 'cached productlist',
      data: cachedProducts,
    });
  }
  let filter = { isDeleted: false };
  if (category) {
    filter.categoryId = category;
  }

  const myProduct = await Product.find(filter)
    .populate('categoryId', 'title')
    .populate('subcategoryId', 'title')
    .lean();
  cache.set(cacheKey, myProduct, 3600);

  res.status(200).json({ message: 'productlist', data: myProduct });
});
exports.createProductWithImages = catchAsync(async (req, res, next) => {
  if (!req.files || req.files.length === 0) {
    return res
      .status(400)
      .json({ message: 'Please upload at least one image' });
  }
  const imagePaths = req.files.map(
    (file) => `/uploads/products/${file.filename}`,
  );
  const productData = {
    ...req.body,
    images: imagePaths, 
  };

  const newProduct = await Product.create(productData);

  res.status(201).json({
    message: 'Product created with multiple images',
    data: newProduct,
  });
});
exports.updateProduct = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const updateData = { ...req.body };

  if (req.files && req.files.length > 0) {
    updateData.images = req.files.map(
      (file) => `/uploads/products/${file.filename}`,
    );
  }

  const myProduct = await Product.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!myProduct) return res.status(404).json({ message: 'Product not found' });

  cache.del(PRODUCT_CACHE_KEY);
  res.status(200).json({ message: 'product updated', data: myProduct });
});
exports.softDeleteProduct = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const myProduct = await Product.findByIdAndUpdate(
    id,
    { isDeleted: true, isActive: false },
    { new: true },
  );

  if (!myProduct) return res.status(404).json({ message: 'Product not found' });

  cache.del(PRODUCT_CACHE_KEY);

  res.status(200).json({ message: 'product moved to trash', data: myProduct });
});
exports.getProductDetails = catchAsync(async (req, res, next) => {
  const { slug } = req.params;

  const product = await Product.findOne({ slug, isDeleted: false })
    .populate('categoryId', 'title')
    .populate('subcategoryId', 'title')
    .lean();

  if (!product) {
    return res.status(404).json({ message: 'Luxury product not found' });
  }

  res.status(200).json({ message: 'Product details fetched', data: product });
});
exports.getRelatedProducts = catchAsync(async (req, res, next) => {
  const { category, excludeId } = req.query;
  if (!category) {
    return res.status(400).json({ message: 'Category ID is required for filtering' });
  }
  const relatedProducts = await Product.find({
    categoryId: category, 
    _id: { $ne: excludeId }, 
    isDeleted: false,
  })
    .limit(4) 
    .populate('categoryId', 'title')
    .lean();

  res
    .status(200)
    .json({ message: 'Related products fetched', data: relatedProducts });
});
exports.getHomeData = catchAsync(async (req, res, next) => {
    const newArrivals = await Product.find({ isDeleted: false })
    .sort({ createdAt: -1 }) 
    .limit(4)
    .populate('categoryId', 'title')
    .lean();

  const topFive = await Product.find({ isDeleted: false })
    .sort({ sold: -1 }) 
    .limit(5)
    .populate('categoryId', 'title')
    .lean();

  res.status(200).json({
    message: 'Home data fetched successfully',
    data: {
      newArrivals,
      topFive,
    },
  });
});
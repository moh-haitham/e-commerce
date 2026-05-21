const supCategory = require('../models/subcategory.model');
const Category = require('../models/category.model');
const catchAsync = require('../utilites/catchAsync.uti');
const cache = require('../utilites/memoryCache.uti');

const SUP_CATEGORY_CACHE_KEY = 'supCategoriesList';


exports.getSupCategories = catchAsync(async (req, res, next) => {

  const cachedSupCategories = cache.get(SUP_CATEGORY_CACHE_KEY);
  if (cachedSupCategories) {
    return res.status(200).json({
      message: 'cached supcategory list',
      data: cachedSupCategories,
    });
  }


  const mySupCategories = await supCategory
    .find({ isDeleted: false })
    .populate('categoryId', 'title')
    .lean();

  
  cache.set(SUP_CATEGORY_CACHE_KEY, mySupCategories, 86400);

  res.status(200).json({ message: 'supcategory list', data: mySupCategories });
});

exports.addsupCategory = catchAsync(async (req, res, next) => {
  const { title, categoryId, isActive, isDeleted } = req.body;


  const parentCategory = await Category.findById(categoryId);
  if (!parentCategory) {
    return res.status(404).json({ message: 'category not found' });
  }

  const mySubCategory = await supCategory.create({
    title,
    categoryId,
    isActive,
    isDeleted,
  });


  cache.del(SUP_CATEGORY_CACHE_KEY);

  res.status(201).json({ message: 'SubCategory added', data: mySubCategory });
});


exports.updateSupCategory = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const updateData = { ...req.body };

  const mySubCategory = await supCategory.findByIdAndUpdate(id, updateData, {
    new: true,
    runValidators: true,
  });

  if (!mySubCategory)
    return res.status(404).json({ message: 'SubCategory not found' });


  cache.del(SUP_CATEGORY_CACHE_KEY);

  res.status(200).json({ message: 'SubCategory updated', data: mySubCategory });
});

exports.softDeleteSupCategory = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const mySubCategory = await supCategory.findByIdAndUpdate(
    id,
    { isDeleted: true, isActive: false },
    { new: true },
  );

  if (!mySubCategory)
    return res.status(404).json({ message: 'SubCategory not found' });


  cache.del(SUP_CATEGORY_CACHE_KEY);

  res
    .status(200)
    .json({ message: 'SubCategory moved to trash', data: mySubCategory });
});
exports.getSubCategoriesByCategoryId = catchAsync(async (req, res, next) => {
  const { categoryId } = req.params; 
  const mySupCategories = await supCategory
    .find({ categoryId: categoryId, isDeleted: false })
    .populate('categoryId', 'title');

  res.status(200).json({
    message: 'subcategory list for category',
    data: mySupCategories,
  });
});
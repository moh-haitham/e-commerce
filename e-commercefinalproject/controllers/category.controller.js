const Category = require('../models/category.model');
const catchAsync = require('../utilites/catchAsync.uti');
const cache = require('../utilites/memoryCache.uti');

const CATEGORY_CACHE_KEY = 'categoriesList';


exports.getCategories = catchAsync(async (req, res, next) => {
  const cachedCategories = cache.get(CATEGORY_CACHE_KEY);
  if (cachedCategories) {
    return res.status(200).json({
      message: 'cached category list',
      data: cachedCategories,
    });
  }


  const myCategories = await Category.find({ isDeleted: false });

  cache.set(CATEGORY_CACHE_KEY, myCategories, 864000);

  res.status(200).json({
    message: 'category list',
    data: myCategories,
  });
});


exports.addCategory = catchAsync(async (req, res, next) => {
  const { title, isDeleted, isActive } = req.body;

  const myCategory = await Category.create({
    title,
    isDeleted,
    isActive,
  });


  cache.del(CATEGORY_CACHE_KEY);

  res.status(201).json({
    message: 'Category added',
    data: myCategory,
  });
});

exports.updateCategory = catchAsync(async (req, res, next) => {
  const { id } = req.params;


  const updatedData = { ...req.body };
  delete updatedData.isDeleted;
  delete updatedData.deletedAt;

  const myCategory = await Category.findByIdAndUpdate(id, updatedData, {
    new: true,
    runValidators: true,
  });

  if (!myCategory)
    return res.status(404).json({ message: 'Category not found' });


  cache.del(CATEGORY_CACHE_KEY);

  res.status(200).json({
    message: 'Category updated successfully',
    data: myCategory,
  });
});

exports.softDeleteCategory = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const myCategory = await Category.findByIdAndUpdate(
    id,
    {
      isDeleted: true,
      deletedAt: new Date(),
      isActive: false, 
    },
    { new: true },
  );

  if (!myCategory)
    return res.status(404).json({ message: 'Category not found' });

    cache.del(CATEGORY_CACHE_KEY);

  res.status(200).json({
    message: 'Category moved to trash successfully',
    data: myCategory,
  });
});

const Ad = require('../models/ads.model');
const catchAsync = require('../utilites/catchAsync.uti');
const cache = require('../utilites/memoryCache.uti');

const ADS_CACHE_KEY = 'activeAds';


exports.getActiveAds = catchAsync(async (req, res, next) => {
  const cachedAds = cache.get(ADS_CACHE_KEY);

  if (cachedAds) {
    return res.status(200).json({
      message: 'Active ads retrieved from cache',
      data: cachedAds,
    });
  }

  const ads = await Ad.find({
    isActive: true,
    isDeleted: false,
  }).sort({ priority: 1 });

  cache.set(ADS_CACHE_KEY, ads, 3600);

  res.status(200).json({
    message: 'Active ads list retrieved from database',
    results: ads.length,
    data: ads,
  });
});
exports.createAd = catchAsync(async (req, res, next) => {
   if (!req.file) {
    return res.status(400).json({ message: 'Ad image is required' });
  }

 
  const { title, priority, isActive } = req.body;

 
  const imageUrl = `/uploads/ads/${req.file.filename}`;

  const newAd = await Ad.create({
    title,
    priority,
    isActive,
    imageUrl, 
  });

  cache.del(ADS_CACHE_KEY);

  res.status(201).json({
    message: 'Ad created successfully',
    data: newAd,
  });
});
exports.updateAd = catchAsync(async (req, res, next) => {
  const { id } = req.params;
  const updatedData = { ...req.body };

  delete updatedData.isDeleted;
  delete updatedData.deletedAt;

  if (req.file) {
    updatedData.imageUrl = `/uploads/ads/${req.file.filename}`;
  }

  const ad = await Ad.findByIdAndUpdate(id, updatedData, {
    new: true,
    runValidators: true,
  });

  if (!ad) return res.status(404).json({ message: 'Ad not found' });

  cache.del(ADS_CACHE_KEY);

  res.status(200).json({
    message: 'Ad updated successfully',
    data: ad,
  });
});
exports.softDeleteAd = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const ad = await Ad.findByIdAndUpdate(
    id,
    { isDeleted: true, deletedAt: new Date(), isActive: false },
    { new: true },
  );

  if (!ad) return res.status(404).json({ message: 'Ad not found' });

  cache.del(ADS_CACHE_KEY);

  res.status(200).json({
    message: 'Ad moved to trash (soft deleted)',
    data: null,
  });
});
exports.getAllAdsAdmin = catchAsync(async (req, res, next) => {
  const ads = await Ad.find({}).sort({ isDeleted: 1, priority: 1 });

  res.status(200).json({
    message: 'All ads retrieved for admin review',
    results: ads.length,
    data: ads,
  });
});
exports.restoreAd = catchAsync(async (req, res, next) => {
  const { id } = req.params;

  const ad = await Ad.findByIdAndUpdate(
    id,
    { isDeleted: false, deletedAt: null, isActive: true },
    { new: true },
  );

  if (!ad) return res.status(404).json({ message: 'Ad not found' });

  cache.del(ADS_CACHE_KEY);

  res.status(200).json({
    message: 'Ad restored successfully to the slider',
    data: ad,
  });
});

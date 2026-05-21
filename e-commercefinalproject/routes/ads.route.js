const express = require('express'); 
const router = express.Router();
const {
getActiveAds,
createAd,
updateAd,
  softDeleteAd,
  getAllAdsAdmin,
  restoreAd,
} = require('../controllers/ads.controller');

const { authanticate } = require('../middelwares/auth.middelware');
const { authorized } = require('../middelwares/role.middelware');
const { upload } = require('../middelwares/upload.middelware');

router.get('/', getActiveAds);


router.post('/', authanticate, authorized('admin'), upload.single('image'), createAd);

router.put(
  '/:id',
  authanticate,
  authorized('admin'),
  upload.single('image'),
  updateAd,
);

router.patch(
  '/:id/soft-delete',
  authanticate,
  authorized('admin'),
  softDeleteAd,
);

router.get('/admin/all', authanticate, authorized('admin'), getAllAdsAdmin);

router.patch('/:id/restore', authanticate, authorized('admin'), restoreAd);

module.exports = router;

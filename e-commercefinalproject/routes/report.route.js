const express = require('express');
const router = express.Router();

const { authanticate } = require('../middelwares/auth.middelware');
const { authorized} = require('../middelwares/role.middelware');
const { getOrderSalesReport } = require('../controllers/reports.controller');

router.get('/sales', authanticate, authorized('admin'), getOrderSalesReport);
module.exports = router;

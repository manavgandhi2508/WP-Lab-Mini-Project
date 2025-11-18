const express = require('express');
const { getTodayTip } = require('../controllers/tipController');

const router = express.Router();

router.get('/today', getTodayTip);

module.exports = router;

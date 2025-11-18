const express = require('express');
const { getCategories, updateCategory, getMonthlyInsights } = require('../controllers/categoryController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getCategories);
router.put('/:id', auth, updateCategory);
router.get('/insights/monthly', auth, getMonthlyInsights);

module.exports = router;

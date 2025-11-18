const express = require('express');
const { getAccounts, getBalance } = require('../controllers/accountController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAccounts);
router.get('/:id/balance', auth, getBalance);

module.exports = router;

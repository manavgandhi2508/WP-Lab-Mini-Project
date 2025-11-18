const Account = require('../models/Account');
const Transaction = require('../models/Transaction');

const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ userId: req.user._id })
      .sort({ updatedAt: -1 });

    res.json(accounts);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getBalance = async (req, res) => {
  try {
    const account = await Account.findOne({
      _id: req.params.id,
      userId: req.user._id
    });

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    res.json({ balance: account.balance });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAccounts,
  getBalance
};

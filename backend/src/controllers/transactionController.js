const Transaction = require('../models/Transaction');
const Account = require('../models/Account');

const createTransaction = async (req, res) => {
  try {
    const { accountId, amount, type, counterparty, categoryId, note } = req.body;

    // Validation
    if (!accountId || !amount || !type || !counterparty) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (!['debit', 'credit'].includes(type)) {
      return res.status(400).json({ message: 'Invalid transaction type' });
    }

    // Verify account ownership
    const account = await Account.findOne({
      _id: accountId,
      userId: req.user._id
    });

    if (!account) {
      return res.status(404).json({ message: 'Account not found' });
    }

    // Create transaction
    const transaction = new Transaction({
      accountId,
      amount: parseFloat(amount),
      type,
      counterparty,
      categoryId,
      note
    });

    await transaction.save();

    // Update account balance
    const balanceChange = type === 'debit' ? -amount : amount;
    account.balance += balanceChange;
    account.updatedAt = new Date();
    await account.save();

    res.status(201).json({
      message: 'Transaction created successfully',
      transaction
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getTransactions = async (req, res) => {
  try {
    const { type, start, end, category, page = 1, limit = 10 } = req.query;
    
    // Build query
    const query = {};
    
    // Get user's accounts
    const userAccounts = await Account.find({ userId: req.user._id }).select('_id');
    const accountIds = userAccounts.map(acc => acc._id);
    
    query.accountId = { $in: accountIds };

    if (type) query.type = type;
    if (category) query.categoryId = category;
    
    // Date range filter
    if (start || end) {
      query.createdAt = {};
      if (start) query.createdAt.$gte = new Date(start);
      if (end) query.createdAt.$lte = new Date(end);
    }

    const skip = (page - 1) * limit;
    
    const transactions = await Transaction.find(query)
      .populate('categoryId', 'name icon color')
      .populate('accountId', 'type numberMasked')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip(skip);

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createTransaction,
  getTransactions
};

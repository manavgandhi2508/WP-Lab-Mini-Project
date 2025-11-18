const Category = require('../models/Category');
const Transaction = require('../models/Transaction');

const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ userId: req.user._id })
      .sort({ name: 1 });

    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { name, icon, color } = req.body;

    const category = await Category.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { name, icon, color },
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMonthlyInsights = async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Get user's accounts
    const Account = require('../models/Account');
    const userAccounts = await Account.find({ userId: req.user._id }).select('_id');
    const accountIds = userAccounts.map(acc => acc._id);

    // Aggregate transactions by category for current month
    const insights = await Transaction.aggregate([
      {
        $match: {
          accountId: { $in: accountIds },
          type: 'debit',
          createdAt: { $gte: startOfMonth, $lte: endOfMonth },
          categoryId: { $exists: true }
        }
      },
      {
        $lookup: {
          from: 'categories',
          localField: 'categoryId',
          foreignField: '_id',
          as: 'category'
        }
      },
      {
        $unwind: '$category'
      },
      {
        $group: {
          _id: '$categoryId',
          categoryName: { $first: '$category.name' },
          categoryIcon: { $first: '$category.icon' },
          categoryColor: { $first: '$category.color' },
          totalAmount: { $sum: '$amount' },
          transactionCount: { $sum: 1 }
        }
      },
      {
        $sort: { totalAmount: -1 }
      }
    ]);

    res.json(insights);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getCategories,
  updateCategory,
  getMonthlyInsights
};

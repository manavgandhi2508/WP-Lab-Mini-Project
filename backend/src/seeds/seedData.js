const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Account = require('../models/Account');
const Transaction = require('../models/Transaction');
const Category = require('../models/Category');
const Tip = require('../models/Tip');

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Account.deleteMany({});
    await Transaction.deleteMany({});
    await Category.deleteMany({});
    await Tip.deleteMany({});

    console.log('Cleared existing data');

    // Create demo user
    const passwordHash = await bcrypt.hash('demo123', 10);
    const demoUser = new User({
      name: 'Manav Gandhi',
      email: 'john@example.com',
      passwordHash
    });
    await demoUser.save();

    console.log('Created demo user');

    // Create accounts for demo user
    const checkingAccount = new Account({
      userId: demoUser._id,
      type: 'checking',
      numberMasked: '****1234',
      balance: 415000.00
    });

    const savingsAccount = new Account({
      userId: demoUser._id,
      type: 'savings',
      numberMasked: '****5678',
      balance: 1245000.00
    });

    await checkingAccount.save();
    await savingsAccount.save();

    console.log('Created accounts');

    // Create categories
    const categories = [
      { userId: demoUser._id, name: 'Food & Dining', icon: '🍔', color: '#FF6B6B' },
      { userId: demoUser._id, name: 'Shopping', icon: '🛍️', color: '#4ECDC4' },
      { userId: demoUser._id, name: 'Transportation', icon: '🚗', color: '#45B7D1' },
      { userId: demoUser._id, name: 'Entertainment', icon: '🎬', color: '#96CEB4' },
      { userId: demoUser._id, name: 'Bills & Utilities', icon: '💡', color: '#FFEAA7' },
      { userId: demoUser._id, name: 'Healthcare', icon: '🏥', color: '#DDA0DD' }
    ];

    const savedCategories = await Category.insertMany(categories);
    console.log('Created categories');

    // Create sample transactions
    const transactions = [
      // Credit transactions
      {
        accountId: savingsAccount._id,
        amount: 41500.00,
        type: 'credit',
        counterparty: 'Salary Deposit',
        note: 'Monthly salary'
      },
      {
        accountId: checkingAccount._id,
        amount: 8300.00,
        type: 'credit',
        counterparty: 'Freelance Payment',
        categoryId: savedCategories[1]._id,
        note: 'Web development project'
      },
      {
        accountId: savingsAccount._id,
        amount: 2075.00,
        type: 'credit',
        counterparty: 'Interest Income',
        categoryId: savedCategories[4]._id,
        note: 'Savings account interest'
      },
      
      // Debit transactions - Food & Dining
      {
        accountId: checkingAccount._id,
        amount: 3776.50,
        type: 'debit',
        counterparty: 'Flipkart',
        categoryId: savedCategories[1]._id,
        note: 'Grocery shopping'
      },
      {
        accountId: checkingAccount._id,
        amount: 2075.00,
        type: 'debit',
        counterparty: 'Starbucks',
        categoryId: savedCategories[0]._id,
        note: 'Dinner with friends'
      },
      {
        accountId: checkingAccount._id,
        amount: 830.00,
        type: 'debit',
        counterparty: 'Domino\'s Pizza',
        categoryId: savedCategories[0]._id,
        note: 'Weekend pizza'
      },
      {
        accountId: checkingAccount._id,
        amount: 1245.00,
        type: 'debit',
        counterparty: 'Zomato',
        categoryId: savedCategories[0]._id,
        note: 'Food delivery'
      },
      
      // Debit transactions - Shopping
      {
        accountId: checkingAccount._id,
        amount: 2490.00,
        type: 'debit',
        counterparty: 'Amazon India',
        categoryId: savedCategories[1]._id,
        note: 'Electronics purchase'
      },
      {
        accountId: checkingAccount._id,
        amount: 1660.00,
        type: 'debit',
        counterparty: 'Myntra',
        categoryId: savedCategories[1]._id,
        note: 'Clothing shopping'
      },
      {
        accountId: checkingAccount._id,
        amount: 4150.00,
        type: 'debit',
        counterparty: 'Croma',
        categoryId: savedCategories[1]._id,
        note: 'Mobile accessories'
      },
      
      // Debit transactions - Transportation
      {
        accountId: checkingAccount._id,
        amount: 7055.00,
        type: 'debit',
        counterparty: 'Indian Oil',
        categoryId: savedCategories[2]._id,
        note: 'Gas refill'
      },
      {
        accountId: checkingAccount._id,
        amount: 2490.00,
        type: 'debit',
        counterparty: 'Uber',
        categoryId: savedCategories[2]._id,
        note: 'Airport transfer'
      },
      {
        accountId: checkingAccount._id,
        amount: 830.00,
        type: 'debit',
        counterparty: 'Ola',
        categoryId: savedCategories[2]._id,
        note: 'Daily commute'
      },
      {
        accountId: checkingAccount._id,
        amount: 2075.00,
        type: 'debit',
        counterparty: 'Metro Card',
        categoryId: savedCategories[2]._id,
        note: 'Monthly pass recharge'
      },
      
      // Debit transactions - Entertainment
      {
        accountId: checkingAccount._id,
        amount: 1078.17,
        type: 'debit',
        counterparty: 'Netflix',
        categoryId: savedCategories[3]._id,
        note: 'Monthly subscription'
      },
      {
        accountId: checkingAccount._id,
        amount: 1245.00,
        type: 'debit',
        counterparty: 'Amazon Prime',
        categoryId: savedCategories[3]._id,
        note: 'Annual subscription'
      },
      {
        accountId: checkingAccount._id,
        amount: 1660.00,
        type: 'debit',
        counterparty: 'PVR Cinemas',
        categoryId: savedCategories[3]._id,
        note: 'Movie tickets'
      },
      {
        accountId: checkingAccount._id,
        amount: 830.00,
        type: 'debit',
        counterparty: 'Spotify',
        categoryId: savedCategories[3]._id,
        note: 'Music subscription'
      },
      
      // Debit transactions - Bills & Utilities
      {
        accountId: checkingAccount._id,
        amount: 12450.00,
        type: 'debit',
        counterparty: 'Airtel',
        categoryId: savedCategories[4]._id,
        note: 'Postpaid bill'
      },
      {
        accountId: checkingAccount._id,
        amount: 3320.00,
        type: 'debit',
        counterparty: 'Tata Power',
        categoryId: savedCategories[4]._id,
        note: 'Electricity bill'
      },
      {
        accountId: checkingAccount._id,
        amount: 2075.00,
        type: 'debit',
        counterparty: 'Mahanagar Gas',
        categoryId: savedCategories[4]._id,
        note: 'Piped gas bill'
      },
      {
        accountId: checkingAccount._id,
        amount: 1660.00,
        type: 'debit',
        counterparty: 'Airtel Broadband',
        categoryId: savedCategories[4]._id,
        note: 'Internet bill'
      },
      
      // Debit transactions - Healthcare
      {
        accountId: checkingAccount._id,
        amount: 2490.00,
        type: 'debit',
        counterparty: 'Apollo Pharmacy',
        categoryId: savedCategories[5]._id,
        note: 'Medicines'
      },
      {
        accountId: checkingAccount._id,
        amount: 4150.00,
        type: 'debit',
        counterparty: 'Fortis Hospital',
        categoryId: savedCategories[5]._id,
        note: 'Health checkup'
      },
      {
        accountId: checkingAccount._id,
        amount: 1245.00,
        type: 'debit',
        counterparty: 'Lenskart',
        categoryId: savedCategories[5]._id,
        note: 'Eyeglasses'
      }
    ];

    await Transaction.insertMany(transactions);
    console.log('Created transactions');

    // Create financial tips
    const tips = [
      { text: "Track every expense to understand your spending patterns.", tag: "budgeting" },
      { text: "Save at least 20% of your income for emergencies.", tag: "savings" },
      { text: "Review your subscriptions monthly and cancel unused ones.", tag: "expenses" },
      { text: "Use cash for discretionary purchases to reduce overspending.", tag: "budgeting" },
      { text: "Set up automatic transfers to your savings account.", tag: "savings" },
      { text: "Compare prices before making major purchases.", tag: "shopping" },
      { text: "Build an emergency fund covering 3-6 months of expenses.", tag: "savings" },
      { text: "Avoid impulse purchases by waiting 24 hours before buying.", tag: "budgeting" }
    ];

    await Tip.insertMany(tips);
    console.log('Created financial tips');

    console.log('Seed data created successfully!');
    console.log('Demo credentials:');
    console.log('Email: john@example.com');
    console.log('Password: demo123');

  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    mongoose.disconnect();
  }
};

// Connect to database and seed
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/banking-app')
  .then(() => {
    console.log('Connected to MongoDB');
    seedData();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

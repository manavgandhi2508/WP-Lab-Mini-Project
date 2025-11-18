import { useState, useEffect } from 'react';
import { api } from '../services/api';

const Dashboard = () => {
  const [accounts, setAccounts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [tip, setTip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [accountsRes, transactionsRes, tipRes] = await Promise.all([
          api.get('/accounts'),
          api.get('/transactions?limit=5'),
          api.get('/tips/today')
        ]);

        setAccounts(accountsRes.data);
        setTransactions(transactionsRes.data.transactions);
        setTip(tipRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-lg text-gray-900 dark:text-white">Loading dashboard...</div>
      </div>
    );
  }

  const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Dashboard</h1>

      {/* Account Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow transition-colors duration-200">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Balance</h2>
          <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(totalBalance)}</p>
        </div>
        
        {accounts.map((account) => (
          <div key={account._id} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow transition-colors duration-200">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white capitalize">{account.type}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{account.numberMasked}</p>
            <p className="text-2xl font-bold text-green-600 dark:text-green-400">{formatCurrency(account.balance)}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Transactions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Transactions</h2>
          </div>
          <div className="p-6">
            {transactions.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No transactions yet</p>
            ) : (
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div key={transaction._id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{transaction.counterparty}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(transaction.createdAt)}</p>
                      {transaction.note && (
                        <p className="text-sm text-gray-600 dark:text-gray-300">{transaction.note}</p>
                      )}
                    </div>
                    <div className="text-right">
                      <p className={`font-semibold ${
                        transaction.type === 'credit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {transaction.type === 'credit' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{transaction.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Tip of the Day */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Tip of the Day</h2>
          </div>
          <div className="p-6">
            {tip ? (
              <div>
                <div className="text-2xl mb-3">💡</div>
                <p className="text-gray-700 dark:text-gray-300 mb-3">{tip.text}</p>
                {tip.tag && (
                  <span className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs px-2 py-1 rounded">
                    #{tip.tag}
                  </span>
                )}
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Loading tip...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

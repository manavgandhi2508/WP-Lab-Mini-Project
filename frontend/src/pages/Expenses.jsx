import { useState, useEffect } from 'react';
import { api } from '../services/api';

const Expenses = () => {
  const [insights, setInsights] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [insightsRes, categoriesRes] = await Promise.all([
          api.get('/categories/insights/monthly'),
          api.get('/categories')
        ]);

        setInsights(insightsRes.data);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error('Error fetching expense data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCategoryUpdate = async (categoryId, updates) => {
    try {
      await api.put(`/categories/${categoryId}`, updates);
      // Refresh data
      const [insightsRes, categoriesRes] = await Promise.all([
        api.get('/categories/insights/monthly'),
        api.get('/categories')
      ]);
      setInsights(insightsRes.data);
      setCategories(categoriesRes.data);
      setEditingCategory(null);
    } catch (error) {
      console.error('Error updating category:', error);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const getTotalExpenses = () => {
    return insights.reduce((sum, item) => sum + item.totalAmount, 0);
  };

  const getTopCategory = () => {
    if (insights.length === 0) return null;
    return insights.reduce((max, item) => 
      item.totalAmount > max.totalAmount ? item : max
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-lg text-gray-900 dark:text-white">Loading expense insights...</div>
      </div>
    );
  }

  const totalExpenses = getTotalExpenses();
  const topCategory = getTopCategory();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-200">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">Expense Tracking</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow transition-colors duration-200">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Total Expenses This Month</h2>
          <p className="text-3xl font-bold text-red-600">{formatCurrency(totalExpenses)}</p>
        </div>
        
        {topCategory && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow transition-colors duration-200">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Top Category</h2>
            <div className="flex items-center">
              <span className="text-2xl mr-2">{topCategory.categoryIcon}</span>
              <div>
                <p className="font-medium text-gray-900 dark:text-white">{topCategory.categoryName}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{formatCurrency(topCategory.totalAmount)}</p>
              </div>
            </div>
          </div>
        )}
        
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow transition-colors duration-200">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Categories</h2>
          <p className="text-3xl font-bold text-blue-600">{categories.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Monthly Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow transition-colors duration-200">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Monthly Breakdown</h2>
          </div>
          <div className="p-6">
            {insights.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No expenses recorded this month</p>
            ) : (
              <div className="space-y-4">
                {insights.map((item) => {
                  const percentage = totalExpenses > 0 ? (item.totalAmount / totalExpenses) * 100 : 0;
                  return (
                    <div key={item._id} className="flex items-center justify-between">
                      <div className="flex items-center flex-1">
                        <span className="text-xl mr-3">{item.categoryIcon}</span>
                        <div className="flex-1">
                          <div className="flex justify-between mb-1">
                            <span className="font-medium text-gray-900 dark:text-white">{item.categoryName}</span>
                            <span className="text-sm text-gray-600">{formatCurrency(item.totalAmount)}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <div className="flex justify-between mt-1">
                            <span className="text-xs text-gray-500">{item.transactionCount} transactions</span>
                            <span className="text-xs text-gray-500">{percentage.toFixed(1)}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Category Management */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow transition-colors duration-200">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Categories</h2>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {categories.map((category) => (
                <div key={category._id} className="flex items-center justify-between p-3 border border-gray-200 dark:border-gray-600 rounded-lg">
                  {editingCategory === category._id ? (
                    <div className="flex-1 flex items-center space-x-2">
                      <input
                        type="text"
                        value={category.name}
                        onChange={(e) => {
                          const updatedCategories = categories.map(c => 
                            c._id === category._id ? { ...c, name: e.target.value } : c
                          );
                          setCategories(updatedCategories);
                        }}
                        className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded"
                      />
                      <input
                        type="text"
                        value={category.icon}
                        onChange={(e) => {
                          const updatedCategories = categories.map(c => 
                            c._id === category._id ? { ...c, icon: e.target.value } : c
                          );
                          setCategories(updatedCategories);
                        }}
                        className="w-16 px-2 py-1 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded"
                      />
                      <input
                        type="color"
                        value={category.color}
                        onChange={(e) => {
                          const updatedCategories = categories.map(c => 
                            c._id === category._id ? { ...c, color: e.target.value } : c
                          );
                          setCategories(updatedCategories);
                        }}
                        className="w-12 h-8 border border-gray-300 dark:border-gray-600 rounded"
                      />
                      <button
                        onClick={() => handleCategoryUpdate(category._id, category)}
                        className="px-2 py-1 bg-green-500 text-white rounded text-sm"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingCategory(null)}
                        className="px-2 py-1 bg-gray-500 text-white rounded text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center">
                        <span 
                          className="text-2xl mr-3 p-2 rounded"
                          style={{ backgroundColor: category.color + '20' }}
                        >
                          {category.icon}
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">{category.name}</span>
                      </div>
                      <button
                        onClick={() => setEditingCategory(category._id)}
                        className="text-blue-600 hover:text-blue-800 text-sm"
                      >
                        Edit
                      </button>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Expenses;

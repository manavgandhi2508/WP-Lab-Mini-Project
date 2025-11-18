const Tip = require('../models/Tip');

const getTodayTip = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Get total count of tips
    const totalTips = await Tip.countDocuments();
    
    if (totalTips === 0) {
      return res.json({ text: "Start saving today for a better tomorrow!", tag: "savings" });
    }
    
    // Use date to get consistent tip for the day
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
    const tipIndex = dayOfYear % totalTips;
    
    const tip = await Tip.findOne().skip(tipIndex);
    
    res.json(tip || { text: "Start saving today for a better tomorrow!", tag: "savings" });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getTodayTip
};

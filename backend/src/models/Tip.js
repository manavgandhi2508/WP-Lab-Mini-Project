const mongoose = require('mongoose');

const tipSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  tag: {
    type: String,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Tip', tipSchema);

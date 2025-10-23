const mongoose = require('mongoose');

const healthRecordSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  scores: {
    sleep: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    appetite: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    stress: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    activity: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    },
    mood: {
      type: Number,
      required: true,
      min: 1,
      max: 10
    }
  },
  overall: {
    type: Number,
    required: true
  },
  recommendation: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('HealthRecord', healthRecordSchema);
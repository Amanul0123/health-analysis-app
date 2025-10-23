const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const HealthRecord = require('../models/HealthRecord');
const authMiddleware = require('../middleware/auth');

// @route   POST /api/health
// @desc    Submit health assessment
// @access  Private
router.post('/', authMiddleware, [
  body('sleep').isInt({ min: 1, max: 10 }).withMessage('Sleep must be between 1-10'),
  body('appetite').isInt({ min: 1, max: 10 }).withMessage('Appetite must be between 1-10'),
  body('stress').isInt({ min: 1, max: 10 }).withMessage('Stress must be between 1-10'),
  body('activity').isInt({ min: 1, max: 10 }).withMessage('Activity must be between 1-10'),
  body('mood').isInt({ min: 1, max: 10 }).withMessage('Mood must be between 1-10')
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { sleep, appetite, stress, activity, mood } = req.body;

  try {
    // Calculate scores (invert stress score)
    const scores = {
      sleep: parseInt(sleep),
      appetite: parseInt(appetite),
      stress: 10 - parseInt(stress), // Inverted: lower stress is better
      activity: parseInt(activity),
      mood: parseInt(mood)
    };

    // Calculate overall score
    const overall = (
      scores.sleep + 
      scores.appetite + 
      scores.stress + 
      scores.activity + 
      scores.mood
    ) / 5;

    // Generate recommendation
    let recommendation;
    if (overall >= 7) {
      recommendation = 'Excellent! Your health metrics are great. Keep up the good work!';
    } else if (overall >= 5) {
      recommendation = 'Good overall health. Consider improving areas with lower scores.';
    } else {
      recommendation = 'Your health needs attention. Focus on sleep, stress management, and regular activity.';
    }

    // Create health record
    const healthRecord = new HealthRecord({
      userId: req.user.id,
      scores,
      overall: parseFloat(overall.toFixed(1)),
      recommendation
    });

    await healthRecord.save();

    res.status(201).json(healthRecord);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/health/history
// @desc    Get user's health history
// @access  Private
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const records = await HealthRecord.find({ userId: req.user.id })
      .sort({ createdAt: -1 });

    res.json(records);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/health/:id
// @desc    Get specific health record
// @access  Private
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const record = await HealthRecord.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    res.json(record);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
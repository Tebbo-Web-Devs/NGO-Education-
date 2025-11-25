const express = require('express');
const FacilitatorSubmission = require('../models/FacilitatorSubmission');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

// Create submission (facilitators only)
router.post('/', protect, authorize('facilitator'), async (req, res) => {
  try {
    const {
      schoolName,
      className,
      classDate,
      studentPresent,
      studentAbsent,
      topicCovered,
      challengesFaced,
      studentEngagement,
      additionalNotes,
    } = req.body;

    const submission = new FacilitatorSubmission({
      facilitatorId: req.user.id,
      schoolName,
      className,
      classDate,
      studentPresent,
      studentAbsent,
      topicCovered,
      challengesFaced,
      studentEngagement,
      additionalNotes,
    });

    await submission.save();
    res.status(201).json({ success: true, submission });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all submissions for a facilitator
router.get('/my-submissions', protect, authorize('facilitator'), async (req, res) => {
  try {
    const submissions = await FacilitatorSubmission.find({ facilitatorId: req.user.id }).sort({
      createdAt: -1,
    });
    res.json({ success: true, submissions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

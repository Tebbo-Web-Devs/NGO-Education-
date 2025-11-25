const express = require('express');
const FacilitatorSubmission = require('../models/FacilitatorSubmission');
const SupervisorVisit = require('../models/SupervisorVisit');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

// Get all facilitator submissions (admin only)
router.get('/facilitator-submissions', protect, authorize('admin'), async (req, res) => {
  try {
    const submissions = await FacilitatorSubmission.find()
      .populate('facilitatorId', 'name email schoolName')
      .sort({ createdAt: -1 });
    res.json({ success: true, submissions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all supervisor visits (admin only)
router.get('/supervisor-visits', protect, authorize('admin'), async (req, res) => {
  try {
    const visits = await SupervisorVisit.find()
      .populate('supervisorId', 'name email')
      .populate('facilitatorId', 'name email schoolName')
      .sort({ createdAt: -1 });
    res.json({ success: true, visits });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get submissions by date range (admin)
router.get('/submissions-by-date', protect, authorize('admin'), async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const submissions = await FacilitatorSubmission.find({
      createdAt: {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      },
    }).populate('facilitatorId', 'name email schoolName');
    res.json({ success: true, submissions });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

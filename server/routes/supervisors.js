const express = require('express');
const SupervisorVisit = require('../models/SupervisorVisit');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

// Create visit report (supervisors only)
router.post('/', protect, authorize('supervisor'), async (req, res) => {
  try {
    const {
      facilitatorId,
      schoolName,
      visitDate,
      facilitatorPresent,
      classOngoing,
      facilitatorPerformance,
      resourcesAvailable,
      classroomCondition,
      studentAttendanceEstimate,
      supportProvided,
      recommendations,
      followUpRequired,
    } = req.body;

    // If facilitatorId is an email, look up the user
    let realFacilitatorId = facilitatorId;
    if (facilitatorId.includes('@')) {
      const facilitator = await User.findOne({ email: facilitatorId });
      if (!facilitator) {
        return res.status(404).json({ message: 'Facilitator not found' });
      }
      realFacilitatorId = facilitator._id;
    }

    const visitReport = new SupervisorVisit({
      supervisorId: req.user.id,
      facilitatorId: realFacilitatorId,
      schoolName,
      visitDate,
      facilitatorPresent,
      classOngoing,
      facilitatorPerformance,
      resourcesAvailable,
      classroomCondition,
      studentAttendanceEstimate,
      supportProvided,
      recommendations,
      followUpRequired,
    });

    await visitReport.save();
    res.status(201).json({ success: true, visitReport });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all visits by a supervisor
router.get('/my-visits', protect, authorize('supervisor'), async (req, res) => {
  try {
    const visits = await SupervisorVisit.find({ supervisorId: req.user.id })
      .populate('facilitatorId', 'name email')
      .sort({ createdAt: -1 });
    res.json({ success: true, visits });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

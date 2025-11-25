const mongoose = require('mongoose');

const supervisorVisitSchema = new mongoose.Schema(
  {
    supervisorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    facilitatorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    schoolName: {
      type: String,
      required: true,
    },
    visitDate: {
      type: Date,
      required: true,
    },
    facilitatorPresent: {
      type: Boolean,
      required: true,
    },
    classOngoing: {
      type: Boolean,
    },
    facilitatorPerformance: {
      type: String,
      enum: ['poor', 'average', 'good', 'excellent'],
    },
    resourcesAvailable: {
      type: Boolean,
    },
    classroomCondition: {
      type: String,
      enum: ['poor', 'average', 'good', 'excellent'],
    },
    studentAttendanceEstimate: {
      type: Number,
    },
    supportProvided: {
      type: String,
    },
    recommendations: {
      type: String,
    },
    followUpRequired: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SupervisorVisit', supervisorVisitSchema);

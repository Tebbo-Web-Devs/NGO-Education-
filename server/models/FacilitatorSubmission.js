const mongoose = require('mongoose');

const facilitatorSubmissionSchema = new mongoose.Schema(
  {
    facilitatorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    schoolName: {
      type: String,
      required: true,
    },
    className: {
      type: String,
      required: true,
    },
    classDate: {
      type: Date,
      required: true,
    },
    studentPresent: {
      type: Number,
      required: true,
    },
    studentAbsent: {
      type: Number,
      required: true,
    },
    topicCovered: {
      type: String,
      required: true,
    },
    challengesFaced: {
      type: String,
    },
    studentEngagement: {
      type: String,
      enum: ['poor', 'average', 'good', 'excellent'],
    },
    additionalNotes: {
      type: String,
    },
    attachmentUrl: {
      type: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FacilitatorSubmission', facilitatorSubmissionSchema);

import React, { useState, useEffect } from 'react';
import { submitSupervisorForm, getSupervisorVisits } from '../services/api';
import './SupervisorDashboard.css';

const SupervisorDashboard = () => {
  const [activeTab, setActiveTab] = useState('form');
  const [visits, setVisits] = useState([]);
  const [formData, setFormData] = useState({
    facilitatorId: '',
    schoolName: '',
    visitDate: '',
    facilitatorPresent: true,
    classOngoing: true,
    facilitatorPerformance: 'good',
    resourcesAvailable: true,
    classroomCondition: 'good',
    studentAttendanceEstimate: '',
    supportProvided: '',
    recommendations: '',
    followUpRequired: false,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (activeTab === 'visits') {
      loadVisits();
    }
  }, [activeTab]);

  const loadVisits = async () => {
    try {
      setLoading(true);
      const response = await getSupervisorVisits();
      setVisits(response.data.visits);
    } catch (error) {
      setMessage('Failed to load visits');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await submitSupervisorForm(formData);
      setMessage('Visit report submitted successfully!');
      setFormData({
        facilitatorId: '',
        schoolName: '',
        visitDate: '',
        facilitatorPresent: true,
        classOngoing: true,
        facilitatorPerformance: 'good',
        resourcesAvailable: true,
        classroomCondition: 'good',
        studentAttendanceEstimate: '',
        supportProvided: '',
        recommendations: '',
        followUpRequired: false,
      });
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to submit form');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <h2>Supervisor</h2>
        <nav>
          <button
            className={activeTab === 'form' ? 'active' : ''}
            onClick={() => setActiveTab('form')}
          >
            Submit Visit Report
          </button>
          <button
            className={activeTab === 'visits' ? 'active' : ''}
            onClick={() => setActiveTab('visits')}
          >
            My Visits
          </button>
        </nav>
      </div>

      <div className="content">
        {message && <div className={message.includes('success') ? 'success' : 'error'}>{message}</div>}

        {activeTab === 'form' && (
          <form onSubmit={handleSubmit} className="form">
            <h2>Submit Facility Visit Report</h2>

            <div className="form-group">
              <label>Facilitator ID (Email) *</label>
              <input
                type="text"
                name="facilitatorId"
                placeholder="Facilitator's email or ID"
                value={formData.facilitatorId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>School Name *</label>
              <input
                type="text"
                name="schoolName"
                value={formData.schoolName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Visit Date *</label>
              <input
                type="date"
                name="visitDate"
                value={formData.visitDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row-checkbox">
              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="facilitatorPresent"
                    checked={formData.facilitatorPresent}
                    onChange={handleChange}
                  />
                  Facilitator Present
                </label>
              </div>

              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="classOngoing"
                    checked={formData.classOngoing}
                    onChange={handleChange}
                  />
                  Class Ongoing
                </label>
              </div>

              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="resourcesAvailable"
                    checked={formData.resourcesAvailable}
                    onChange={handleChange}
                  />
                  Resources Available
                </label>
              </div>

              <div className="checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="followUpRequired"
                    checked={formData.followUpRequired}
                    onChange={handleChange}
                  />
                  Follow-up Required
                </label>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Facilitator Performance *</label>
                <select
                  name="facilitatorPerformance"
                  value={formData.facilitatorPerformance}
                  onChange={handleChange}
                >
                  <option value="poor">Poor</option>
                  <option value="average">Average</option>
                  <option value="good">Good</option>
                  <option value="excellent">Excellent</option>
                </select>
              </div>

              <div className="form-group">
                <label>Classroom Condition *</label>
                <select
                  name="classroomCondition"
                  value={formData.classroomCondition}
                  onChange={handleChange}
                >
                  <option value="poor">Poor</option>
                  <option value="average">Average</option>
                  <option value="good">Good</option>
                  <option value="excellent">Excellent</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Student Attendance Estimate</label>
              <input
                type="number"
                name="studentAttendanceEstimate"
                value={formData.studentAttendanceEstimate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Support Provided</label>
              <textarea
                name="supportProvided"
                value={formData.supportProvided}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Recommendations</label>
              <textarea
                name="recommendations"
                value={formData.recommendations}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        )}

        {activeTab === 'visits' && (
          <div className="visits">
            <h2>My Visits</h2>
            {loading ? (
              <p>Loading...</p>
            ) : visits.length === 0 ? (
              <p>No visits recorded yet</p>
            ) : (
              <table className="visits-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>School</th>
                    <th>Facilitator</th>
                    <th>Present</th>
                    <th>Performance</th>
                    <th>Follow-up</th>
                    <th>Recorded</th>
                  </tr>
                </thead>
                <tbody>
                  {visits.map((visit) => (
                    <tr key={visit._id}>
                      <td>{new Date(visit.visitDate).toLocaleDateString()}</td>
                      <td>{visit.schoolName}</td>
                      <td>{visit.facilitatorId?.name || 'N/A'}</td>
                      <td>{visit.facilitatorPresent ? 'Yes' : 'No'}</td>
                      <td>{visit.facilitatorPerformance}</td>
                      <td>{visit.followUpRequired ? 'Yes' : 'No'}</td>
                      <td>{new Date(visit.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SupervisorDashboard;

import React, { useState, useEffect } from 'react';
import { submitFacilitatorForm, getFacilitatorSubmissions } from '../services/api';
import './FacilitatorDashboard.css';

const FacilitatorDashboard = () => {
  const [activeTab, setActiveTab] = useState('form');
  const [submissions, setSubmissions] = useState([]);
  const [formData, setFormData] = useState({
    schoolName: '',
    className: '',
    classDate: '',
    studentPresent: '',
    studentAbsent: '',
    topicCovered: '',
    challengesFaced: '',
    studentEngagement: 'good',
    additionalNotes: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (activeTab === 'submissions') {
      loadSubmissions();
    }
  }, [activeTab]);

  const loadSubmissions = async () => {
    try {
      setLoading(true);
      const response = await getFacilitatorSubmissions();
      setSubmissions(response.data.submissions);
    } catch (error) {
      setMessage('Failed to load submissions');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await submitFacilitatorForm(formData);
      setMessage('Class report submitted successfully!');
      setFormData({
        schoolName: '',
        className: '',
        classDate: '',
        studentPresent: '',
        studentAbsent: '',
        topicCovered: '',
        challengesFaced: '',
        studentEngagement: 'good',
        additionalNotes: '',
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
        <h2>Facilitator</h2>
        <nav>
          <button
            className={activeTab === 'form' ? 'active' : ''}
            onClick={() => setActiveTab('form')}
          >
            Submit Class Report
          </button>
          <button
            className={activeTab === 'submissions' ? 'active' : ''}
            onClick={() => setActiveTab('submissions')}
          >
            My Reports
          </button>
        </nav>
      </div>

      <div className="content">
        {message && <div className={message.includes('success') ? 'success' : 'error'}>{message}</div>}

        {activeTab === 'form' && (
          <form onSubmit={handleSubmit} className="form">
            <h2>Submit Class Report</h2>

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

            <div className="form-row">
              <div className="form-group">
                <label>Class Name *</label>
                <input
                  type="text"
                  name="className"
                  value={formData.className}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Class Date *</label>
                <input
                  type="date"
                  name="classDate"
                  value={formData.classDate}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Students Present *</label>
                <input
                  type="number"
                  name="studentPresent"
                  value={formData.studentPresent}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Students Absent *</label>
                <input
                  type="number"
                  name="studentAbsent"
                  value={formData.studentAbsent}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Topic Covered *</label>
              <textarea
                name="topicCovered"
                value={formData.topicCovered}
                onChange={handleChange}
                required
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Challenges Faced</label>
              <textarea
                name="challengesFaced"
                value={formData.challengesFaced}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Student Engagement *</label>
              <select
                name="studentEngagement"
                value={formData.studentEngagement}
                onChange={handleChange}
              >
                <option value="poor">Poor</option>
                <option value="average">Average</option>
                <option value="good">Good</option>
                <option value="excellent">Excellent</option>
              </select>
            </div>

            <div className="form-group">
              <label>Additional Notes</label>
              <textarea
                name="additionalNotes"
                value={formData.additionalNotes}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </form>
        )}

        {activeTab === 'submissions' && (
          <div className="submissions">
            <h2>My Reports</h2>
            {loading ? (
              <p>Loading...</p>
            ) : submissions.length === 0 ? (
              <p>No reports submitted yet</p>
            ) : (
              <table className="submissions-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>School</th>
                    <th>Class</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Engagement</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((sub) => (
                    <tr key={sub._id}>
                      <td>{new Date(sub.classDate).toLocaleDateString()}</td>
                      <td>{sub.schoolName}</td>
                      <td>{sub.className}</td>
                      <td>{sub.studentPresent}</td>
                      <td>{sub.studentAbsent}</td>
                      <td>{sub.studentEngagement}</td>
                      <td>{new Date(sub.createdAt).toLocaleDateString()}</td>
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

export default FacilitatorDashboard;

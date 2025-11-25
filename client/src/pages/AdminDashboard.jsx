import React, { useState, useEffect } from 'react';
import { getAllFacilitatorSubmissions, getAllSupervisorVisits } from '../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('facilitators');
  const [facilitatorData, setFacilitatorData] = useState([]);
  const [supervisorData, setSupervisorData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, [activeTab]);

  const loadData = async () => {
    try {
      setLoading(true);
      if (activeTab === 'facilitators') {
        const response = await getAllFacilitatorSubmissions();
        setFacilitatorData(response.data.submissions);
      } else {
        const response = await getAllSupervisorVisits();
        setSupervisorData(response.data.visits);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const data = activeTab === 'facilitators' ? facilitatorData : supervisorData;
    if (data.length === 0) return;

    const headers = Object.keys(data[0]).filter((key) => typeof data[0][key] !== 'object');
    const csv = [
      headers.join(','),
      ...data.map((row) => headers.map((key) => `"${row[key]}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTab}-data-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <h2>Admin Dashboard</h2>
        <nav>
          <button
            className={activeTab === 'facilitators' ? 'active' : ''}
            onClick={() => setActiveTab('facilitators')}
          >
            Facilitator Reports
          </button>
          <button
            className={activeTab === 'supervisors' ? 'active' : ''}
            onClick={() => setActiveTab('supervisors')}
          >
            Supervisor Visits
          </button>
        </nav>
      </div>

      <div className="content">
        <div className="header">
          <h2>{activeTab === 'facilitators' ? 'Facilitator Reports' : 'Supervisor Visits'}</h2>
          <button onClick={exportToCSV} className="export-btn">
            Export to CSV
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : activeTab === 'facilitators' ? (
          <div className="data-section">
            {facilitatorData.length === 0 ? (
              <p>No facilitator reports</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Facilitator</th>
                    <th>School</th>
                    <th>Class</th>
                    <th>Present</th>
                    <th>Absent</th>
                    <th>Topic</th>
                    <th>Engagement</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {facilitatorData.map((item) => (
                    <tr key={item._id}>
                      <td>{new Date(item.classDate).toLocaleDateString()}</td>
                      <td>{item.facilitatorId?.name}</td>
                      <td>{item.schoolName}</td>
                      <td>{item.className}</td>
                      <td>{item.studentPresent}</td>
                      <td>{item.studentAbsent}</td>
                      <td>{item.topicCovered.substring(0, 30)}...</td>
                      <td>{item.studentEngagement}</td>
                      <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="data-section">
            {supervisorData.length === 0 ? (
              <p>No supervisor visits</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Supervisor</th>
                    <th>Facilitator</th>
                    <th>School</th>
                    <th>Present</th>
                    <th>Performance</th>
                    <th>Resources</th>
                    <th>Follow-up</th>
                    <th>Recorded</th>
                  </tr>
                </thead>
                <tbody>
                  {supervisorData.map((item) => (
                    <tr key={item._id}>
                      <td>{new Date(item.visitDate).toLocaleDateString()}</td>
                      <td>{item.supervisorId?.name}</td>
                      <td>{item.facilitatorId?.name}</td>
                      <td>{item.schoolName}</td>
                      <td>{item.facilitatorPresent ? 'Yes' : 'No'}</td>
                      <td>{item.facilitatorPerformance}</td>
                      <td>{item.resourcesAvailable ? 'Yes' : 'No'}</td>
                      <td>{item.followUpRequired ? 'Yes' : 'No'}</td>
                      <td>{new Date(item.createdAt).toLocaleDateString()}</td>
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

export default AdminDashboard;

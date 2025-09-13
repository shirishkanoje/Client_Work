import { useApplications } from '../context/ApplicationsContext';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function ApplicationsTable() {
  const [selectedId, setSelectedId] = useState(null);
  const navigate = useNavigate();
  const { applications } = useApplications();

  return (
    <div className="table-section">
      <div className="table-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Applications</h2>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {selectedId && (
            <button className="view-btn" onClick={() => navigate(`/details/${selectedId}`)}>
              View items
            </button>
          )}
          <button className="add-btn" onClick={() => navigate('/add')}>
            + Add Application
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="app-table">
          <thead>
            <tr>
              <th></th>
              <th>Submitted by</th>
              <th>Status</th>
              <th>Submitted</th>
              <th>File</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app.id}>
                <td>
                  <input
                    type="radio"
                    name="selectedApp"
                    onChange={() => setSelectedId(app.id)}
                    checked={selectedId === app.id}
                  />
                </td>
                <td>{app.name}</td>
                <td><StatusBadge status={app.status} /></td>
                <td>{app.submittedAt}</td>
                <td>
                  {app.file ? (
                    <a href={`/${app.file}`} download>{app.file}</a>
                  ) : (
                    <span style={{ color: '#999' }}>No file</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="table-actions">
        <a href="#" className="view-link">View all applications</a>
      </div>
    </div>
  );
}

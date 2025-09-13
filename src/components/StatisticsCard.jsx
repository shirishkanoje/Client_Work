import { useApplications } from '../context/ApplicationsContext';

export default function StatisticsCard() {
  const { applications } = useApplications();

  const total = applications.length;
  const pending = applications.filter(app => app.status === 'Pending').length;
  const approved = applications.filter(app => app.status === 'Approved').length;

  return (
    <div className="stats-section">
      <div className="stats-summary">
        <h2>Statistics</h2>
      </div>

      <div className="stats-boxes">
        <div className="stats-box">
          <h4>Total Submitted</h4>
          <p>{total}</p>
        </div>
        <div className="stats-box">
          <h4>Pending Applications</h4>
          <p>{pending}</p>
        </div>
        <div className="stats-box">
          <h4>Approved Applications</h4>
          <p>{approved}</p>
        </div>
      </div>
    </div>
  );
}

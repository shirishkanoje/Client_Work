import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatisticsCard from '../components/StatisticsCard';
import ApplicationsTable from '../components/ApplicationsTable';
import '../styles/App.css';

export default function ApplicationConsole() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-panel">
        <Navbar />
        <h1 className="page-title">Application Console</h1>
        <div className="scrollable-section">
          <StatisticsCard />
          <ApplicationsTable />
        </div>
      </div>
    </div>
  );
}

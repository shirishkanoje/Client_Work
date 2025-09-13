import { Routes, Route } from 'react-router-dom';
import ApplicationConsole from './pages/ApplicationConsole';
import ApplicationDetails from './pages/ApplicationDetails';
import AddApplication from './pages/AddApplication';

function App() {
  return (
    <div className="light-mode">
      <Routes>
        <Route path="/" element={<ApplicationConsole />} />
        <Route path="/details/:id" element={<ApplicationDetails />} />
        <Route path="/add" element={<AddApplication />} />
      </Routes>
    </div>
  );
}

export default App;

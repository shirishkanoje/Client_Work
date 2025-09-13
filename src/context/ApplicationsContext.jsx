import { createContext, useContext, useState, useEffect } from 'react';
import { applications as mockData } from '../mock/applications';

const ApplicationsContext = createContext();

export function ApplicationsProvider({ children }) {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('applications');
    if (saved) {
      const parsed = JSON.parse(saved);
      const merged = [...mockData, ...parsed.filter(app => !mockData.some(m => m.id === app.id))];
      return merged;
    }
    return mockData;
  });

  useEffect(() => {
    const customApps = applications.filter(app => !mockData.some(m => m.id === app.id));
    localStorage.setItem('applications', JSON.stringify(customApps));
  }, [applications]);

  const addApplication = (newApp) => {
    setApplications(prev => [...prev, newApp]);
  };

  return (
    <ApplicationsContext.Provider value={{ applications, addApplication }}>
      {children}
    </ApplicationsContext.Provider>
  );
}

export function useApplications() {
  return useContext(ApplicationsContext);
}

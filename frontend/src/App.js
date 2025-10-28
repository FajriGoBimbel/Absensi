import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import '@/App.css';
import { Toaster } from '@/components/ui/sonner';

// Pages
import LandingPage from '@/pages/LandingPage';
import CaptainDashboard from '@/pages/CaptainDashboard';
import GuardCheckIn from '@/pages/GuardCheckIn';
import AttendanceHistory from '@/pages/AttendanceHistory';
import CounterManagement from '@/pages/CounterManagement';

function App() {
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    // Check for stored user role
    const storedRole = localStorage.getItem('userRole');
    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  const handleRoleSelect = (role) => {
    setUserRole(role);
    localStorage.setItem('userRole', role);
  };

  const handleLogout = () => {
    setUserRole(null);
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
  };

  return (
    <div className="App min-h-screen">
      <BrowserRouter>
        <Routes>
          <Route 
            path="/" 
            element={
              userRole ? 
                (userRole === 'captain' ? <Navigate to="/captain" /> : <Navigate to="/guard" />) : 
                <LandingPage onRoleSelect={handleRoleSelect} />
            } 
          />
          <Route 
            path="/captain" 
            element={
              userRole === 'captain' ? 
                <CaptainDashboard onLogout={handleLogout} /> : 
                <Navigate to="/" />
            } 
          />
          <Route 
            path="/guard" 
            element={
              userRole === 'guard' ? 
                <GuardCheckIn onLogout={handleLogout} /> : 
                <Navigate to="/" />
            } 
          />
          <Route 
            path="/attendance" 
            element={
              userRole ? 
                <AttendanceHistory userRole={userRole} onLogout={handleLogout} /> : 
                <Navigate to="/" />
            } 
          />
          <Route 
            path="/counters" 
            element={
              userRole === 'captain' ? 
                <CounterManagement onLogout={handleLogout} /> : 
                <Navigate to="/" />
            } 
          />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;
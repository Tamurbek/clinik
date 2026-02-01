import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { TreatmentBook } from './pages/TreatmentBook';
import { Registration } from './pages/Registration';
import { Billing } from './pages/Billing';

import { Patients } from './pages/Patients';

function App() {
  return (
    <Router>
      <div className="layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/register" element={<Registration />} />
            <Route path="/edit/:id" element={<Registration />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/schedule" element={<TreatmentBook />} /> {/* Shared view for demo */}
            <Route path="/treatment/:id" element={<TreatmentBook />} />
            <Route path="/billing" element={<Billing />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

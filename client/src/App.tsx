import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/Register';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirect root to register for now */}
        <Route path="/" element={<Navigate to="/register" />} />
        <Route path="/register" element={<Register />} />
        {/* We will add Login and Dashboard routes next */}
        <Route path="/login" element={<div>Login Page (Coming Soon)</div>} />
        <Route path="/dashboard" element={<div>Dashboard (Coming Soon)</div>} />
      </Routes>
    </Router>
  );
}

export default App;
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimateUIProvider } from '@animate-ui/react/provider';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import Search from './pages/Search';
import MyBookingsPage from './pages/MyBookings';

function App() {
  return (
    <AnimateUIProvider tempo={1}>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/search" element={<Search />} />
          <Route path="/my-bookings" element={<MyBookingsPage />} />
        </Routes>
      </Router>
    </AnimateUIProvider>
  );
}

export default App;

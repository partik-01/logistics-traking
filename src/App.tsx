import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import BuyerPage from './pages/BuyerPage';
import FactoryPage from './pages/FactoryPage';
import TrackingPage from './pages/TrackingPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Routes>
          <Route path="/" element={<BuyerPage />} />
          <Route path="/factory" element={<FactoryPage />} />
          <Route path="/tracking" element={<TrackingPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import LocationSelector from './components/LocationSelector';
import Toast from './components/Toast';
import HomePage from './pages/HomePage';
import BusinessDetailsPage from './pages/BusinessDetailsPage';

export default function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen noise-overlay">
          <Navbar />
          <CartDrawer />
          <CheckoutModal />
          <OrderSuccessModal />
          <LocationSelector />
          <Toast />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/business/:id" element={<BusinessDetailsPage />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Cars from "./pages/Cars";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";
import MyBookings from "./pages/MyBookings";
import CarDetails from "./pages/carDetails";

import OwnerDashboard from "./pages/OwnerDashboard";
import AddCar from "./pages/AddCar";
import ManageCars from "./pages/ManageCars";
import EditCar from "./pages/EditCar";
import OwnerBookings from "./pages/OwnerBookings";

import PaymentPending from "./pages/PaymentPending";
import GoogleSuccess from "./pages/GoogleSuccess";
import ChooseRole from "./pages/ChooseRole";
import Account from "./pages/Account";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/cars" element={<Cars />} />
        <Route path="/car/:id" element={<CarDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Google auth */}
        <Route path="/google-success" element={<GoogleSuccess />} />
        <Route path="/choose-role" element={<ChooseRole />} />

        {/* Auth routes (User must login) */}
        <Route
          path="/account"
          element={
            <ProtectedRoute>
              <Account />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout/:carId"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment-pending"
          element={
            <ProtectedRoute>
              <PaymentPending />
            </ProtectedRoute>
          }
        />
        <Route
          path="/success"
          element={
            <ProtectedRoute>
              <Success />
            </ProtectedRoute>
          }
        />
        <Route path="/cancel" element={<Cancel />} />

        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          }
        />

        {/* Owner protected routes */}
        <Route
          path="/owner"
          element={
            <ProtectedRoute role="ADMIN">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/add-car"
          element={
            <ProtectedRoute role="ADMIN">
              <AddCar />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/manage-cars"
          element={
            <ProtectedRoute role="ADMIN">
              <ManageCars />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/edit-car/:id"
          element={
            <ProtectedRoute role="ADMIN">
              <EditCar />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/bookings"
          element={
            <ProtectedRoute role="ADMIN">
              <OwnerBookings />
            </ProtectedRoute>
          }
        />

        {/* Default */}
        <Route path="*" element={<Cars />} />
      </Routes>
    </Router>
  );
}

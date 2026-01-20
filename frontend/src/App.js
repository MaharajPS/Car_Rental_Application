import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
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

export default function App(){
  return(
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/cars" element={<Cars/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/checkout/:carId" element={<Checkout/>}/>
        <Route path="/payment-pending" element={<PaymentPending/>}/>
        <Route path="/success" element={<Success/>}/>
        <Route path="/cancel" element={<Cancel/>}/>
        <Route path="/bookings" element={<MyBookings/>}/>
        <Route path="/car/:id" element={<CarDetails/>}/>

        <Route path="/owner" element={<OwnerDashboard/>}/>
        <Route path="/owner/add-car" element={<AddCar/>}/>
        <Route path="/owner/manage-cars" element={<ManageCars/>}/>
        <Route path="/owner/edit-car/:id" element={<EditCar/>}/>
        <Route path="/owner/bookings" element={<OwnerBookings/>}/>
      </Routes>
    </Router>
  );
}

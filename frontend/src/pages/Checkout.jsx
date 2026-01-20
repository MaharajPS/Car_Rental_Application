import { useParams, useNavigate, useLocation } from "react-router-dom";
import { createStripeSession } from "../services/api";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Checkout() {
  const { carId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const params = new URLSearchParams(location.search);
  const days = Number(params.get("days")) || 1;

  const [car, setCar] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8080/cars/${carId}`)
      .then(res => setCar(res.data));
  }, [carId]);

  if (!car) return <p className="text-center mt-10">Loading...</p>;

  const subTotal = car.pricePerDay * days;
  const tax = subTotal * 0.12;
  const platformFee = 199;
  const finalTotal = subTotal + tax + platformFee;

  const handlePayment = async () => {
    if (!user) return navigate("/login");

    alert("Redirecting to payment... Please do not refresh.");

    const res = await createStripeSession(user.id, carId, days);
    window.location.href = res.data;
  };

  return (
    <div className="max-w-3xl mx-auto p-8 bg-white shadow-lg rounded-lg mt-10">
      <h2 className="text-2xl font-bold mb-4">Checkout Summary</h2>

      <div className="border-b pb-4 mb-4">
        <p><b>Car:</b> {car.brand} {car.model}</p>
        <p><b>Days:</b> {days}</p>
        <p><b>Price per day:</b> ₹{car.pricePerDay}</p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>₹{subTotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>GST (12%)</span>
          <span>₹{tax.toFixed(2)}</span>
        </div>

        <div className="flex justify-between">
          <span>Platform Fee</span>
          <span>₹{platformFee}</span>
        </div>

        <div className="flex justify-between font-bold text-lg mt-2">
          <span>Total</span>
          <span>₹{finalTotal.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={handlePayment}
        className="mt-6 w-full bg-green-600 text-white px-6 py-3 rounded-lg font-semibold"
      >
        Pay ₹{finalTotal.toFixed(2)}
      </button>
    </div>
  );
}

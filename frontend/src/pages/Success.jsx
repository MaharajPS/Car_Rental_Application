import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { confirmPayment } from "../services/api";

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const sessionId = params.get("session_id");
    if (sessionId) confirmPayment(sessionId);
    setTimeout(() => navigate("/bookings"), 3000);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-8 rounded shadow-lg text-center">
        <h2 className="text-2xl font-bold text-green-600">Payment Successful 🎉</h2>
      </div>
    </div>
  );
}

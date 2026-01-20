import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function PaymentPending() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const sessionId = params.get("session_id");

  useEffect(() => {
    setTimeout(() => {
      navigate(`/success?session_id=${sessionId}`);
    }, 2000);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-yellow-50">
      <div className="bg-white p-8 rounded shadow-lg text-center">
        <h2 className="text-2xl font-bold text-yellow-600">
          ⏳ Payment in Progress...
        </h2>
        <p className="mt-4">
          Please wait while we confirm your payment.
        </p>
      </div>
    </div>
  );
}

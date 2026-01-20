import { useEffect, useState } from "react";
import { getUserBookings, downloadInvoice } from "../services/api";

export default function MyBookings() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      getUserBookings(user.id).then(res => setBookings(res.data));
    }
  }, []);

  const handleDownload = async (bookingId) => {
    const res = await downloadInvoice(bookingId);

    const blob = new Blob([res.data], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `invoice-${bookingId}.pdf`;
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        bookings.map(b => (
          <div key={b.id} className="bg-white p-4 shadow mb-3 rounded">
            <p><b>Car ID:</b> {b.carId}</p>
            <p><b>Booked At:</b> {b.bookingDate}</p>
            <p><b>Days:</b> {b.daysBooked}</p>
            <p><b>Price/day:</b> ₹{b.basePricePerDay}</p>
            <p><b>Tax:</b> ₹{b.taxAmount}</p>
            <p><b>Platform Fee:</b> ₹{b.platformFee}</p>
            <p className="font-bold"><b>Total Paid:</b> ₹{b.finalAmount}</p>
            <p><b>Status:</b> {b.paymentStatus}</p>

            {b.paymentStatus === "PAID" && (
              <button
                onClick={() => handleDownload(b.id)}
                className="mt-3 bg-blue-600 text-white px-4 py-2 rounded"
              >
                Download Invoice (PDF)
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

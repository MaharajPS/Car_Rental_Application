import { useEffect, useState } from "react";
import { getOwnerBookings } from "../services/api";

export default function OwnerBookings() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    getOwnerBookings(user.id).then(res => setBookings(res.data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Booking History</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        bookings.map(b => (
          <div key={b.bookingId}
            className="bg-white p-4 shadow mb-3 rounded">
            <p><b>Car:</b> {b.carName}</p>
            <p><b>Customer:</b> {b.customerName}</p>
            <p><b>Booked At:</b> {b.bookingDate}</p>
            <p><b>Days:</b> {b.daysBooked}</p>
            <p><b>Price/day:</b> ₹{b.basePricePerDay}</p>
            <p><b>Tax:</b> ₹{b.taxAmount}</p>
            <p><b>Platform Fee:</b> ₹{b.platformFee}</p>
            <p className="font-bold"><b>Total:</b> ₹{b.finalAmount}</p>
          </div>

        ))
      )}
    </div>
  );
}

import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";

export default function PaymentPage() {
  const { registrationId } = useParams();
  const { registrations, events, markPaid } = useData();
  const reg = registrations.find((r) => r.id === registrationId);
  const event = events.find((e) => e.id === reg?.eventId);
  const nav = useNavigate();

  if (!reg) return <div>Invalid registration</div>;

  function handlePay() {
    // Mock payment success
    markPaid(registrationId, 3); // 3 months subscription
    // After payment, go to student profile page (we route to /student and user may view)
    nav("/student");
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-bold mb-3">Payment for {event?.title}</h2>
      <p className="mb-3">Amount: ₹{event?.price}</p>

      <div className="space-y-3">
        <input placeholder="Card number" className="w-full p-2 border rounded" />
        <div className="flex gap-2">
          <input placeholder="MM/YY" className="w-1/2 p-2 border rounded" />
          <input placeholder="CVC" className="w-1/2 p-2 border rounded" />
        </div>
        <button onClick={handlePay} className="btn bg-brand-500 text-white w-full">Pay Now</button>
      </div>
    </div>
  );
}

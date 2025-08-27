import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useData } from "../context/DataContext";

export default function RegisterForm() {
  const { eventId } = useParams();
  const { events, createRegistration } = useData();
  const event = events.find((e) => e.id === eventId);
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    area: ""
  });

  function handleSubmit(e) {
    e.preventDefault();
    const regId = createRegistration({ eventId, ...form });
    nav(`/payment/${regId}`);
  }

  return (
    <div className="max-w-xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-xl font-bold mb-2">Register for {event?.title}</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full p-2 border rounded" />
        <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full p-2 border rounded" />
        <input required placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="w-full p-2 border rounded" />
        <input required placeholder="Area (city/locality)" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} className="w-full p-2 border rounded" />
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold">Fee: ₹{event?.price}</div>
          <button className="btn bg-brand-500 text-white">Proceed to Payment</button>
        </div>
      </form>
    </div>
  );
}

import React, { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  function handleSubmit(e) {
    e.preventDefault();
    alert("Message received (mock). We will contact you.");
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="max-w-2xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-2xl font-bold mb-3">Contact Us</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input required value={form.name} onChange={(e)=>setForm({...form, name: e.target.value})} placeholder="Your name" className="w-full p-2 border rounded" />
        <input required value={form.email} onChange={(e)=>setForm({...form, email: e.target.value})} placeholder="Email" className="w-full p-2 border rounded" />
        <textarea required value={form.message} onChange={(e)=>setForm({...form, message: e.target.value})} placeholder="Message" className="w-full p-2 border rounded" rows="5" />
        <button className="btn bg-brand-500 text-white">Send Message</button>
      </form>
    </div>
  );
}

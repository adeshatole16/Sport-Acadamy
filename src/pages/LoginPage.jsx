import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const { loginAsStudent, loginAsCoach } = useAuth();
  const nav = useNavigate();

  function handleLogin(e) {
    e.preventDefault();
    if (role === "student") {
      loginAsStudent({ name: name || "Student", email });
      nav("/student");
    } else {
      loginAsCoach({ name: name || "Coach", email });
      nav("/coach");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={handleLogin} className="space-y-3">
        <label className="block">
          <span className="text-sm text-gray-600">Role</span>
          <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full p-2 border rounded">
            <option value="student">Student</option>
            <option value="coach">Coach</option>
          </select>
        </label>

        <label className="block">
          <span className="text-sm text-gray-600">Name</span>
          <input className="w-full p-2 border rounded" value={name} onChange={(e) => setName(e.target.value)} required />
        </label>

        <label className="block">
          <span className="text-sm text-gray-600">Email</span>
          <input className="w-full p-2 border rounded" value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
        </label>

        <button className="btn bg-brand-500 text-white w-full">Login as {role}</button>
      </form>
    </div>
  );
}

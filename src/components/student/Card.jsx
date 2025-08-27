import React from "react";

export default function StudentCard({ student }) {
  if (!student) return <div>No student data yet.</div>;

  const activeRegistration = student.registrations?.length ? "Active" : "Expired";

  return (
    <div>
      <div className="p-4 border rounded-md mb-4">
        <h3 className="text-lg font-semibold">{student.name}</h3>
        <p className="text-sm text-gray-600">Phone: {student.phone}</p>
        <p className="mt-2">
          Subscription: <span className={`font-bold ${activeRegistration === "Active" ? "text-green-600" : "text-red-600"}`}>{activeRegistration}</span>
        </p>
        <div className="mt-3 flex gap-2">
          <button className="btn bg-blue-600 text-white">Download Card</button>
          <button className="btn border">Pay / Renew</button>
        </div>
      </div>
    </div>
  );
}

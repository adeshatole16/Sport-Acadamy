import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
import StudentCard from "../components/student/Card";
import AttendanceView from "../components/student/Attendance";
import ScheduleView from "../components/student/Schedule";
import PerformanceView from "../components/student/Performance";

export default function StudentDashboard() {
  const { user } = useAuth();
  const { students } = useData();
  const myStudent = students.find((s) => s.phone === user?.email || s.phone === user?.phone) || students[0] || null;
  const [tab, setTab] = useState("card");

  return (
    <div className="max-w-4xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-2xl font-bold mb-4">Student Dashboard</h2>
      <div className="flex gap-3 mb-4">
        <button onClick={() => setTab("card")} className={`px-3 py-2 rounded ${tab === "card" ? "bg-brand-500 text-white" : "bg-gray-100"}`}>Card</button>
        <button onClick={() => setTab("attendance")} className={`px-3 py-2 rounded ${tab === "attendance" ? "bg-brand-500 text-white" : "bg-gray-100"}`}>Attendance</button>
        <button onClick={() => setTab("schedule")} className={`px-3 py-2 rounded ${tab === "schedule" ? "bg-brand-500 text-white" : "bg-gray-100"}`}>Schedule</button>
        <button onClick={() => setTab("performance")} className={`px-3 py-2 rounded ${tab === "performance" ? "bg-brand-500 text-white" : "bg-gray-100"}`}>Performance</button>
      </div>

      <div>
        {tab === "card" && <StudentCard student={myStudent} />}
        {tab === "attendance" && <AttendanceView student={myStudent} />}
        {tab === "schedule" && <ScheduleView />}
        {tab === "performance" && <PerformanceView student={myStudent} />}
      </div>
    </div>
  );
}

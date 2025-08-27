import React, { useState } from "react";
import { useData } from "../context/DataContext";
import { useAuth } from "../context/AuthContext";

export default function CoachDashboard() {
  const { students, addCoach, markAttendance, uploadPerformance } = useData();
  const { user } = useAuth();
  const [coachInfo, setCoachInfo] = useState({ name: user?.name || "", area: "", phone: "" });
  const [selectedPhone, setSelectedPhone] = useState("");
  const [perf, setPerf] = useState({ title: "", startVideoUrl: "", endVideoUrl: "" });

  function handleRegisterCoach(e) {
    e.preventDefault();
    addCoach(coachInfo);
    alert("Coach registered locally (mock).");
  }

  function handleMarkAttendance(phone) {
    markAttendance(phone);
    alert("Marked present for today (mock).");
  }

  function handleUploadPerformance(e) {
    e.preventDefault();
    uploadPerformance(selectedPhone, { ...perf, coach: coachInfo.name || user?.name });
    setPerf({ title: "", startVideoUrl: "", endVideoUrl: "" });
    alert("Performance uploaded.");
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded shadow p-6 space-y-6">
      <h2 className="text-2xl font-bold">Coach Dashboard</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-4 border rounded">
          <h3 className="font-semibold mb-2">Coach Registration</h3>
          <form onSubmit={handleRegisterCoach} className="space-y-2">
            <input value={coachInfo.name} onChange={(e)=>setCoachInfo({...coachInfo, name:e.target.value})} placeholder="Name" className="w-full p-2 border rounded" />
            <input value={coachInfo.phone} onChange={(e)=>setCoachInfo({...coachInfo, phone:e.target.value})} placeholder="Phone" className="w-full p-2 border rounded" />
            <input value={coachInfo.area} onChange={(e)=>setCoachInfo({...coachInfo, area:e.target.value})} placeholder="Area" className="w-full p-2 border rounded" />
            <button className="btn bg-brand-500 text-white">Register</button>
          </form>
        </div>

        <div className="p-4 border rounded">
          <h3 className="font-semibold mb-2">Students</h3>
          <div className="space-y-2 max-h-64 overflow-auto">
            {students.map(s => (
              <div key={s.phone} className="flex items-center justify-between p-2 border rounded">
                <div>
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-sm text-gray-500">{s.phone} · {s.area}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>handleMarkAttendance(s.phone)} className="btn border">Mark Present</button>
                  <button onClick={()=>setSelectedPhone(s.phone)} className="btn bg-brand-500 text-white">Select</button>
                </div>
              </div>
            ))}
            {!students.length && <p className="text-sm text-gray-500">No students yet (after registration students appear here).</p>}
          </div>
        </div>
      </div>

      <div className="p-4 border rounded">
        <h3 className="font-semibold mb-2">Upload Performance for Selected Student</h3>
        <form onSubmit={handleUploadPerformance} className="grid md:grid-cols-3 gap-2">
          <input placeholder="Student phone selected" value={selectedPhone} onChange={(e)=>setSelectedPhone(e.target.value)} className="p-2 border rounded col-span-3" />
          <input placeholder="Title" value={perf.title} onChange={(e)=>setPerf({...perf, title: e.target.value})} className="p-2 border rounded" />
          <input placeholder="Start video URL" value={perf.startVideoUrl} onChange={(e)=>setPerf({...perf, startVideoUrl: e.target.value})} className="p-2 border rounded" />
          <input placeholder="End video URL" value={perf.endVideoUrl} onChange={(e)=>setPerf({...perf, endVideoUrl: e.target.value})} className="p-2 border rounded" />
          <button className="btn bg-brand-500 text-white col-span-3">Upload Performance</button>
        </form>
      </div>
    </div>
  );
}

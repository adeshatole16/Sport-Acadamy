import React from "react";

export default function AttendanceView({ student }) {
  if (!student) return <div>No student selected.</div>;

  return (
    <div>
      <h3 className="font-semibold mb-2">Attendance</h3>
      {student.attendance && student.attendance.length ? (
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="py-2">Date</th>
              <th>Status</th>
              <th>Note</th>
            </tr>
          </thead>
          <tbody>
            {student.attendance.map((a, i) => (
              <tr key={i} className="border-t">
                <td className="py-2">{new Date(a.date).toLocaleDateString()}</td>
                <td>{a.present ? "Present" : "Absent"}</td>
                <td>{a.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-sm text-gray-500">No attendance recorded yet.</p>
      )}
    </div>
  );
}

import React from "react";

export default function PerformanceView({ student }) {
  if (!student) return <div>No data</div>;

  return (
    <div>
      <h3 className="font-semibold mb-2">Performance (added by coach)</h3>

      {student.performances && student.performances.length ? (
        <div className="space-y-3">
          {student.performances.map((p, i) => (
            <div key={i} className="p-3 border rounded">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-sm text-gray-500">Coach: {p.coach}</p>
                </div>
                <div className="flex gap-2">
                  {p.startVideoUrl && <a className="btn border" href={p.startVideoUrl} target="_blank">Start Video</a>}
                  {p.endVideoUrl && <a className="btn border" href={p.endVideoUrl} target="_blank">End Video</a>}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-500">No performance records yet.</p>
      )}
    </div>
  );
}

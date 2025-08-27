import React from "react";

const schedule = [
  { level: "Beginner", workouts: ["Warm-up", "Basic dribbling", "Coordination"] },
  { level: "Moderate", workouts: ["Shooting practice", "Small sided games"] },
  { level: "Medium", workouts: ["Tactical drills", "Endurance running"] },
  { level: "Personal Skill", workouts: ["One-on-one coaching", "Skill polishing"] }
];

export default function ScheduleView() {
  return (
    <div>
      <h3 className="font-semibold mb-4">Level & Workout Schedule</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {schedule.map((s) => (
          <div key={s.level} className="p-4 border rounded">
            <h4 className="font-bold">{s.level}</h4>
            <ul className="mt-2 list-disc pl-5">
              {s.workouts.map((w, i) => <li key={i}>{w}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

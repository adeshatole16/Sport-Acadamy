import React, { createContext, useContext, useState } from "react";
import { v4 as uuidv4 } from "uuid";

/*
 DataContext holds:
  - events list
  - registrations
  - students (profile + attendance + schedule + performances)
  - coaches (simple)
 Functions to register, pay, mark attendance, coach upload performance
*/

const DataContext = createContext();

const sampleEvents = [
  {
    id: "football",
    title: "Badminton",
    description: "Badminton is a racket sport played with a shuttlecock and racquets, either individually against one opponent (singles) or in teams of two (doubles). The objective is to hit the shuttlecock over a net and land it within the opponent's half of the court, scoring points when the opponent fails to return it. Badminton is a fast-paced sport requiring agility, speed, and strategic thinking. ",
    whatWeProvide: ["Coach guidance", "Area", "Practice sessions"],
    price: 899,
   image: "/images/badminton.jpg"
  },
  
  {
    id: "basketball",
    title: "Basketball Clinic",
    description: "Skill development, dribbling, and matches.",
    whatWeProvide: ["Coach guidance", "Court access", "Water"],
    price: 899
  },
  {
    id: "swimming",
    title: "Swimming Basics",
    description: "Beginner to medium levels, safety & technique.",
    whatWeProvide: ["Pool access", "Coach", "Safety gear"],
    price: 899
    
  }
];

export function DataProvider({ children }) {
  const [events] = useState(sampleEvents);
  const [registrations, setRegistrations] = useState([]); // {id, eventId, name,... paid:false, subscriptionExpiry:null}
  const [students, setStudents] = useState([]); // {studentId, name, phone, age, area, registrations:[], attendance:[], performance:[]}
  const [coaches, setCoaches] = useState([]);

  function createRegistration(data) {
    const id = uuidv4();
    const reg = { id, ...data, paid: false, createdAt: Date.now() };
    setRegistrations((s) => [...s, reg]);
    // If student does not exist create minimal student
    if (!students.find((st) => st.phone === data.phone)) {
      const sid = uuidv4();
      setStudents((s) => [
        ...s,
        {
          studentId: sid,
          name: data.name,
          phone: data.phone,
          age: data.age,
          area: data.area,
          registrations: [id],
          attendance: [],
          performances: []
        }
      ]);
    } else {
      // push registration id into existing student
      setStudents((s) =>
        s.map((st) =>
          st.phone === data.phone ? { ...st, registrations: [...st.registrations, id] } : st
        )
      );
    }
    return id;
  }

  function markPaid(registrationId, months = 1) {
    setRegistrations((r) => r.map((reg) => (reg.id === registrationId ? { ...reg, paid: true, subscriptionExpiry: Date.now() + months * 30 * 24 * 3600 * 1000 } : reg)));
    // also update student card (find by registration)
  }

  function addCoach(coach) {
    setCoaches((c) => [...c, { coachId: uuidv4(), ...coach }]);
  }

  function markAttendance(studentPhone, date = Date.now(), present = true, note = "") {
    setStudents((s) => s.map((st) => (st.phone === studentPhone ? { ...st, attendance: [...st.attendance, { date, present, note }] } : st)));
  }

  function uploadPerformance(studentPhone, performance) {
    // performance: {title, startVideoUrl, endVideoUrl, coach}
    setStudents((s) => s.map((st) => (st.phone === studentPhone ? { ...st, performances: [...st.performances, performance] } : st)));
  }

  const value = {
    events,
    registrations,
    students,
    coaches,
    createRegistration,
    markPaid,
    addCoach,
    markAttendance,
    uploadPerformance
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  return useContext(DataContext);
}

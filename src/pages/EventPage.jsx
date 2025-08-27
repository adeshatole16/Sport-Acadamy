import React from "react";
import { useParams, Link } from "react-router-dom";
import { useData } from "../context/DataContext";

export default function EventPage() {
  const { id } = useParams();
  const { events } = useData();
  const event = events.find((e) => e.id === id);

  if (!event) return <div>Event not found</div>;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded shadow p-6">
      <h2 className="text-2xl font-bold">{event.title}</h2>
      <p className="text-gray-700 mt-2">{event.description}</p>

      <div className="mt-4">
        <h3 className="font-semibold">What we provide</h3>
        <ul className="list-disc pl-5 mt-2 text-gray-700">
          {event.whatWeProvide.map((w, i) => <li key={i}>{w}</li>)}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-xl font-bold">₹{event.price}</div>
        <Link to={`/register/${event.id}`} className="btn bg-brand-500 text-white">Register</Link>
      </div>
    </div>
  );
}

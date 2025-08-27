import React from "react";
import { useData } from "../context/DataContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";


export default function HomePage() {
  const { events } = useData();

  return (
    <div>
      <section className="rounded-lg p-6 bg-gradient-to-r from-blue-50 to-purple-50 mb-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold mb-2">Adip Academy</h1>
            <p className="text-gray-700 max-w-xl">From Passion to Profession — training & skill development for kids & young athletes.</p>
            <div className="mt-4">
              <Link to="/login" className="btn bg-brand-500 text-white">Join Now</Link>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <motion.div
              initial={{ scale: 0.98 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-4 rounded shadow"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {events.map(ev => (
                  <div key={ev.id} className="p-3 border rounded hover:shadow-lg transition">
                    <h3 className="font-semibold">{ev.title}</h3>
                    <p className="text-sm text-gray-500">{ev.description}</p>
                    <p className="mt-2 font-bold">₹{ev.price}</p>
                    <Link to={`/events/${ev.id}`} className="text-sm text-brand-700 mt-2 inline-block">View Event →</Link>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Slides / Highlights</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div key={i} whileHover={{ scale: 1.02 }} className="bg-white rounded shadow p-4">
              <div className="h-40 bg-gray-100 rounded mb-3 flex items-center justify-center text-gray-400">Slide {i + 1}</div>
              <h3 className="font-semibold">Slide headline {i + 1}</h3>
              <p className="text-sm text-gray-500">Short description for card {i + 1}</p>
            </motion.div>
          ))}
        </div>
         <EventsSection />
      </section>
    </div>
  );
}

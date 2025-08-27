import { useContext } from "react";
import { DataContext } from "../context/DataContext";

export default function EventsSection() {
  const { events } = useContext(DataContext);

  return (
    <div className="bg-[#F5F6FA] p-8">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Upcoming Events</h2>
      
      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {events.map(event => (
          <div
            key={event.id}
            className="min-w-[320px] bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex-shrink-0"
          >
            {/* Event Image */}
            <div className="h-48 w-full overflow-hidden rounded-t-2xl">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Event Info */}
            <div className="p-5">
              <h3 className="text-xl font-semibold text-gray-800">
                {event.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {event.date} • {event.location}
              </p>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {event.description}
              </p>

              <button className="mt-4 w-full py-2 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

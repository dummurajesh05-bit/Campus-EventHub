import { Link } from "react-router-dom";

function Events() {

  const events = [
    {
      id: "hackathon",
      title: "Hackathon 2026",
      club: "Coding Club",
      date: "12 Aug 2026",
      location: "Auditorium",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    },
    {
      id: "robotics",
      title: "Robotics Workshop",
      club: "Robotics Club",
      date: "14 Aug 2026",
      location: "Lab 3",
      image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c"
    },
    {
      id: "dance",
      title: "Dance Battle",
      club: "Dance Club",
      date: "15 Aug 2026",
      location: "Main Stage",
      image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-10">
        Campus Events
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {events.map((event) => (

          <div
            key={event.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition duration-300"
          >

            <img
              src={event.image}
              alt={event.title}
              className="h-48 w-full object-cover"
            />

            <div className="p-6">

              <h2 className="text-2xl font-bold text-blue-600">
                {event.title}
              </h2>

              <p className="text-gray-600 mt-2">
                Club: {event.club}
              </p>

              <p className="text-gray-600">
                Date: {event.date}
              </p>

              <p className="text-gray-600">
                Location: {event.location}
              </p>

              <Link
                to={`/events/${event.id}`}
                className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                View Details
              </Link>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Events;
import { useParams, Link } from "react-router-dom";

function EventDetails() {

  const { id } = useParams();

  const events = {
    hackathon: {
      title: "Hackathon 2026",
      club: "Coding Club",
      date: "12 Aug 2026",
      location: "Auditorium",
      description:
        "Join the biggest coding event on campus and build innovative projects.",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475"
    },

    robotics: {
      title: "Robotics Workshop",
      club: "Robotics Club",
      date: "14 Aug 2026",
      location: "Lab 3",
      description:
        "Learn robotics basics and build your own robotic systems.",
      image: "https://images.unsplash.com/photo-1535378620166-273708d44e4c"
    },

    dance: {
      title: "Dance Battle",
      club: "Dance Club",
      date: "15 Aug 2026",
      location: "Main Stage",
      description:
        "Show your dance talent and compete with the best performers.",
      image: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e"
    }
  };

  const event = events[id];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-6">

      <div className="bg-white max-w-3xl rounded-xl shadow-lg overflow-hidden">

        <img
          src={event.image}
          alt={event.title}
          className="w-full h-64 object-cover"
        />

        <div className="p-8">

          <h1 className="text-3xl font-bold text-blue-600 mb-4">
            {event.title}
          </h1>

          <p className="text-gray-700 mb-6">
            {event.description}
          </p>

          <div className="space-y-3 text-gray-700">

            <p><strong>Club:</strong> {event.club}</p>

            <p><strong>Date:</strong> {event.date}</p>

            <p><strong>Location:</strong> {event.location}</p>

            <p><strong>Registration Fee:</strong> Free</p>

          </div>

          <Link
            to="/register-event"
            className="mt-8 inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Register Now
          </Link>

        </div>

      </div>

    </div>
  );
}

export default EventDetails;
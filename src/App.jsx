import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import EventRegister from "./pages/EventRegister";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100">

      {/* Navbar */}
      <nav className="bg-white/80 backdrop-blur-md shadow-md p-4 flex justify-between items-center sticky top-0 z-50">

        <h1 className="text-2xl font-bold text-blue-600">
          Campus EventHub
        </h1>

        <div className="space-x-6 text-gray-700 font-medium">

          <Link className="hover:text-blue-600 transition" to="/">
            Home
          </Link>

          <Link className="hover:text-blue-600 transition" to="/events">
            Events
          </Link>

          <Link className="hover:text-blue-600 transition" to="/login">
            Login
          </Link>

          <Link
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition shadow"
            to="/register"
          >
            Register
          </Link>

        </div>

      </nav>

      {/* Routes */}
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/events" element={<Events />} />

        <Route path="/events/:id" element={<EventDetails />} />

        <Route path="/register-event" element={<EventRegister />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

      </Routes>

    </div>
  );
}

export default App;
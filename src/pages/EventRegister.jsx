function EventRegister() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 flex items-center justify-center p-6">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-2xl font-bold text-blue-600 mb-6 text-center">
          Event Registration
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="text"
          placeholder="Department"
          className="w-full border p-3 rounded-lg mb-4"
        />

        <input
          type="text"
          placeholder="Year"
          className="w-full border p-3 rounded-lg mb-6"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Submit Registration
        </button>

      </div>

    </div>
  );
}

export default EventRegister;
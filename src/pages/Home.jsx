function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-100 flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-5xl font-bold text-gray-800">
        Discover Amazing
        <span className="text-blue-600"> Campus Events</span>
      </h1>

      <p className="text-gray-600 mt-6 max-w-xl">
        Campus EventHub helps students discover events, register easily,
        and helps clubs schedule events at the best time to maximize participation.
      </p>

      <div className="mt-8 flex gap-6">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 shadow-lg">
          Explore Events
        </button>

        <button className="border border-gray-400 px-6 py-3 rounded-xl hover:bg-gray-100">
          Host an Event
        </button>
      </div>

    </div>
  );
}

export default Home;
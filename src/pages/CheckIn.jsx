
function CheckIn() {
  return (
    <div className="min-h-screen bg-blue-950 text-white flex flex-col items-center justify-center px-6">
      <h1 className="text-5xl font-bold mb-4">Check In</h1>

      <p className="text-gray-300 mb-10 text-center">
        Check in online quickly and get your boarding pass before your flight.
      </p>

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-4xl">
        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            placeholder="Booking Reference"
            className="border border-gray-300 rounded-lg px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-900"
          />

          <input
            type="text"
            placeholder="Last Name"
            className="border border-gray-300 rounded-lg px-4 py-3 text-black focus:outline-none focus:ring-2 focus:ring-blue-900"
          />
        </div>

        <button className="w-full mt-8 bg-blue-950 hover:bg-blue-900 text-white py-3 rounded-lg text-lg font-semibold transition">
          Check In Now
        </button>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-5xl">
        <div className="bg-blue-900 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-2">24 Hours</h2>
          <p>Online check-in opens 24 hours before departure.</p>
        </div>

        <div className="bg-blue-900 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-2">Boarding Pass</h2>
          <p>Download or print your boarding pass instantly.</p>
        </div>

        <div className="bg-blue-900 p-6 rounded-xl">
          <h2 className="text-xl font-bold mb-2">Save Time</h2>
          <p>Skip long airport queues and travel faster.</p>
        </div>
      </div>
    </div>
  );
}

export default CheckIn
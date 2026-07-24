

import React from "react";


function FlightStatus() {
  return (
    <div className="bg-blue-950 text-white min-h-screen">

      {/* Hero Section */}
      <section
        className="h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="bg-black/60 w-full h-full flex items-center justify-center">
          <div className="text-center px-6">
            <h1 className="text-6xl font-bold mb-6">
              Flight Status
            </h1>

            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Stay informed with real-time flight updates, gate changes,
              delays, arrivals and departures.
            </p>

            <button className="mt-8 bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8 py-4 rounded-xl">
              Track Flight
            </button>
          </div>
        </div>
      </section>

      {/* Search Box */}
      <section className="max-w-6xl mx-auto -mt-20 relative z-20 px-6">
        <div className="bg-white rounded-3xl shadow-2xl p-8">

          <h2 className="text-3xl text-blue-950 font-bold text-center mb-8">
            Search Your Flight
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">

            <input
              type="text"
              placeholder="Flight Number"
              className="border rounded-xl px-4 py-4 text-black"
            />

            <input
              type="text"
              placeholder="Departure"
              className="border rounded-xl px-4 py-4 text-black"
            />

            <input
              type="text"
              placeholder="Destination"
              className="border rounded-xl px-4 py-4 text-black"
            />

            <input
              type="date"
              className="border rounded-xl px-4 py-4 text-black"
            />

          </div>

          <button className="w-full mt-8 bg-blue-950 hover:bg-blue-900 text-white py-4 rounded-xl font-bold">
            Search Flight
          </button>

        </div>
      </section>

      {/* Status Cards */}
      <section className="max-w-6xl mx-auto py-20 px-6">

        <h2 className="text-4xl font-bold text-center mb-12">
          Live Flight Status
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-blue-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <div className="text-5xl">🟢</div>
            <h3 className="text-2xl font-bold mt-4">On Time</h3>
            <p className="text-gray-300 mt-2">
              Flights operating on schedule.
            </p>
          </div>

          <div className="bg-blue-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <div className="text-5xl">🟡</div>
            <h3 className="text-2xl font-bold mt-4">Delayed</h3>
            <p className="text-gray-300 mt-2">
              Updated departure times.
            </p>
          </div>

          <div className="bg-blue-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <div className="text-5xl">🔵</div>
            <h3 className="text-2xl font-bold mt-4">Boarding</h3>
            <p className="text-gray-300 mt-2">
              Boarding is now open.
            </p>
          </div>

          <div className="bg-blue-900 rounded-2xl p-8 text-center hover:scale-105 duration-300">
            <div className="text-5xl">🔴</div>
            <h3 className="text-2xl font-bold mt-4">Cancelled</h3>
            <p className="text-gray-300 mt-2">
              Flight cancelled due to operational reasons.
            </p>
          </div>

        </div>
      </section>

    </div>
    
  );
}

export default FlightStatus;

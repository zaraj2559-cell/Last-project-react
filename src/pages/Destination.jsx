

function Destination() {
  const destinations = [
    {
      id: 1,
      city: "Dubai",
      country: "United Arab Emirates",
      image:
        "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    },
    {
      id: 2,
      city: "London",
      country: "United Kingdom",
      image:
        "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad",
    },
    {
      id: 3,
      city: "Paris",
      country: "France",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34",
    },
    {
      id: 4,
      city: "New York",
      country: "United States",
      image:
        "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2",
    },
    {
      id: 5,
      city: "Tokyo",
      country: "Japan",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf",
    },
    {
      id: 6,
      city: "Abu Dhabi",
      country: "United Arab Emirates",
      image:
        "https://images.unsplash.com/photo-1577717903315-1691ae25ab3f",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Explore Destinations */}
      <div className="bg-[#6B4F1D] text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold">
            Explore Destinations
          </h1>

          <p className="mt-5 text-lg">
            Discover the world's most beautiful cities with
            Etihad Airways.
          </p>

          <div className="mt-10 flex flex-col md:flex-row justify-center gap-4">

            <input
              type="text"
              placeholder="From"
              className="bg-white text-black px-4 py-3 rounded-lg w-72"
            />

            <input
              type="text"
              placeholder="To"
              className="bg-white text-black px-4 py-3 rounded-lg w-72"
            />

            <button className="bg-yellow-500 hover:bg-yellow-600 px-8 py-3 rounded-lg font-bold">
              Booking
            </button>

          </div>

        </div>
      </div>

      {/* Destination Cards */}

      <div className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-4xl font-bold text-center mb-12">
          Popular Destinations
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {destinations.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 duration-300"
            >

              <img
                src={item.image}
                alt={item.city}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="text-2xl font-bold">
                  {item.city}
                </h3>

                <p className="text-gray-500">
                  {item.country}
                </p>

                <button className="mt-5 w-full bg-[#6B4F1D] hover:bg-[#4f3814] text-white py-3 rounded-lg">
                  Book Flight
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Destination;
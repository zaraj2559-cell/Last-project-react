import React from "react";


function Explore() {
   
  return (
    <div className="bg-blue-950 text-white">

      {/* Hero */}
      <section
        className="h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="bg-black/60 h-full flex items-center">

          <div className="max-w-7xl mx-auto px-6">

            <span className="bg-yellow-500 text-black px-4 py-2 rounded-full font-bold">
              Etihad Airways
            </span>

            <h1 className="text-6xl font-bold mt-6">
              Explore The World
            </h1>

            <p className="text-xl text-gray-300 mt-6 max-w-2xl">
              Fly with confidence and discover extraordinary destinations
              across the globe with Etihad Airways.
            </p>

            <div className="mt-10 flex gap-4">
              <button className="bg-yellow-500 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-400">
                Book Flight
              </button>

              <button className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-950">
                Explore Offers
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* Search */}

      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="bg-white rounded-3xl p-8 shadow-2xl">

          <h2 className="text-4xl text-blue-950 font-bold text-center mb-8">
            Search Destination
          </h2>

          <div className="grid md:grid-cols-4 gap-5">

            <input
              className="border rounded-xl p-4 text-black"
              placeholder="From"
            />

            <input
              className="border rounded-xl p-4 text-black"
              placeholder="To"
            />

            <input
              type="date"
              className="border rounded-xl p-4 text-black"
            />

            <button className="bg-blue-950 rounded-xl text-white font-bold">
              Search
            </button>

          </div>

        </div>

      </section>
      {/* Popular Destinations */}

<section className="py-20 px-6">

  <h2 className="text-5xl font-bold text-center mb-12">
    Popular Destinations
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

    {[
      {
        city: "Dubai",
        image:
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
      },
      {
        city: "Abu Dhabi",
        image:
          "https://images.unsplash.com/photo-1578898887932-dce23a595ad4?auto=format&fit=crop&w=800&q=80",
      },
      {
        city: "Paris",
        image:
          "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      },
      {
        city: "London",
        image:
          "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=80",
      },
      {
         city: "Tokyo",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80",
      },
     
      {
          city: "Barcelona",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=900&q=80",
      },
      {
        city: "Zurich",
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=900&q=80",
      },
      {
          city: "Maldives",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80",
      },
       {
    city: "Dubai",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Abu Dhabi",
    image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Paris",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "London",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Tokyo",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Singapore",
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "New York",
    image: "https://images.unsplash.com/photo-1499092346589-b9b6be3e94b2?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Rome",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Istanbul",
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Maldives",
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Doha",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80",
  },
  
  {
    city: "Bangkok",
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Seoul",
    image: "https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Sydney",
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Toronto",
    image: "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Barcelona",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&w=900&q=80",
  },
  {
    city: "Amsterdam",
    image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?auto=format&fit=crop&w=900&q=80",
  },
 
  {
    city: "Zurich",
    image: "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=900&q=80",
  },
      {
        city: "Tokyo",
        image:
          "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
      },
    ].map((item) => (
      <div
        key={item.city}
        className="bg-blue-900 rounded-2xl overflow-hidden hover:scale-105 duration-300"
      >
        <img
          src={item.image}
          alt={item.city}
          className="w-full h-56 object-cover"
        />

        <div className="p-5">

          <h3 className="text-2xl font-bold">
            {item.city}
          </h3>

          <p className="text-gray-300 mt-3">
            Discover amazing places with Etihad Airways.
          </p>

          <button className="mt-5 bg-yellow-500 text-black px-5 py-2 rounded-lg font-bold">
            Explore
          </button> 

        </div>

      </div>
    ))}

  </div>

</section>
    </div>

  );
}

export default Explore;
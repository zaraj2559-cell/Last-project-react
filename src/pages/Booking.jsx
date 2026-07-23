function Booking() {
  return (

    <div className="min-h-screen bg-blue-400 p-10">

      <div className="max-w-6xl mx-auto bg-white shadow-2xl rounded-2xl p-8">

        <h1 className="text-4xl font-bold text-blue-600 mb-6">
          Book Your Flight
        </h1>

        <div className="flex gap-6 mb-8 text-gray-700">
          <label>
            <input type="radio" name="trip" /> Round Trip
          </label>

          <label>
            <input type="radio" name="trip" /> One Way
          </label>

          <label>
            <input type="radio" name="trip" /> Multi City
          </label>
        </div>


        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block text-gray-600 mb-2 font-medium">
              From Country
            </label>

            <select className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-400">
              <option>Select departure country</option>
              <option>United Arab Emirates (UAE)</option>
              <option>Somalia</option>
              <option>United Kingdom</option>
              <option>Italy</option>
              <option>Turkey</option>
              <option>Saudi Arabia</option>
              <option>USA</option>
            </select>
          </div>


          <div>
            <label className="block text-gray-600 mb-2 font-medium">
              To Country
            </label>

            <select className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-400">
              <option>Select destination country</option>
              <option>United Arab Emirates (UAE)</option>
              <option>Somalia</option>
              <option>United Kingdom</option>
              <option>Italy</option>
              <option>Turkey</option>
              <option>Saudi Arabia</option>
              <option>USA</option>
            </select>
          </div>

        </div>


        <div className="grid md:grid-cols-4 gap-6 mt-6">

          <div>
            <label className="block text-gray-600 mb-2">
              Departure
            </label>

            <input
              type="date"
              className="w-full border rounded-xl p-4"/>
          </div>


          <div>
            <label className="block text-gray-600 mb-2">
              Return
            </label>

            <input
              type="date"
              className="w-full border rounded-xl p-4"/>
          </div>


          <div>
            <label className="block text-gray-600 mb-2">
              Passenger
            </label>

            <select className="w-full border rounded-xl p-4">
              <option>1 Passenger</option>
              <option>2 Passengers</option>
              <option>3 Passengers</option>
            </select>
          </div>


          <div>
            <label className="block text-gray-600 mb-2">
              Cabin Class
            </label>

            <select className="w-full border rounded-xl p-4">
              <option>Economy</option>
              <option>Business</option>
              <option>First Class</option>
            </select>
          </div>

        </div>


        <div className="mt-6">
          <label className="block text-gray-600 mb-2">
            Promo Code
          </label>

          <input
            type="text"
            placeholder="Enter promo code"
            className="w-full md:w-1/3 border rounded-xl p-4"/>
        </div>


        <button
          onClick={() => alert("Searching flights...")}
          className="mt-8 bg-blue-400 text-white font-bold px-12 py-4 rounded-xl hover:bg-blue-600 transition">
          Search Flights
        </button>


      </div>

    </div>
  );
}

export default Booking;
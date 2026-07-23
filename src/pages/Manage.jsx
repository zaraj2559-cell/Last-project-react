function Manage() {
  return (
    
    <div className="min-h-screen bg-blue-400 py-12 px-6">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-10">
        <h1 className="text-4xl font-bold text-blue-600 text-center">
          Manage Your Booking
        </h1>

        <p className="text-gray-600 text-center mt-3 mb-10">
          Retrieve your booking to update your flight, seat, baggage, passenger details, meals, or cancellation.
        </p>

       
        <div className="grid md:grid-cols-2 gap-6">

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Booking Reference
            </label>

            <input
              type="text"
              placeholder="Enter booking reference"
              className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none"/>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Last Name
            </label>

            <input
              type="text"
              placeholder="Enter last name"
              className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none"/>
          </div>
        </div>

        <button
          onClick={() => alert("Finding your booking...")}
          className="w-full mt-8 bg-blue-400 text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition">
          Find My Booking
        </button>

        <div className="border-t mt-12 pt-10">

          <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
            Manage Your Trip
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Change Flight
              </label>

              <select className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>Select an option</option>
                <option>Change Date</option>
                <option>Change Time</option>
                <option>Change Destination</option>
                <option>Upgrade Cabin</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Select Seat
              </label>

              <select className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>Select a seat</option>
                <option>Window Seat</option>
                <option>Aisle Seat</option>
                <option>Middle Seat</option>
                <option>Extra Legroom</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Add Baggage
              </label>

              <select className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>Select baggage</option>
                <option>10 kg</option>
                <option>20 kg</option>
                <option>30 kg</option>
                <option>40 kg</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Passenger Details
              </label>

              <select className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>Select an option</option>
                <option>Update Name</option>
                <option>Update Passport</option>
                <option>Update Contact Number</option>
                <option>Update Email</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Special Meals
              </label>

              <select className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>Select a meal</option>
                <option>Halal Meal</option>
                <option>Vegetarian Meal</option>
                <option>Vegan Meal</option>
                <option>Gluten-Free Meal</option>
                <option>Children's Meal</option>
              </select>
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Cancel Booking
              </label>

              <select className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-400 outline-none">
                <option>Select an option</option>
                <option>Cancel Entire Booking</option>
                <option>Cancel One Passenger</option>
                <option>Request Refund</option>
                <option>Travel Credit</option>
              </select>
            </div>

          </div>

          <button
            onClick={() => alert("Your booking has been updated.")}
            className="w-full mt-8 bg-blue-400 text-white font-bold py-4 rounded-xl hover:bg-blue-600 transition">
            Update Booking
          </button>

        </div>

      </div>

    </div>
  );
}

export default Manage;
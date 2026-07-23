

function Hero() {
  return (
    
    <div className="h-[600px] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/1200x/79/65/c0/7965c03ac66586c8f692dcdb1bab2499.jpg')"
      }}
    >
      <div className="bg-black/40 w-full h-full flex items-center">
        <div className="px-10 text-white max-w-xl">
          <h1 className="text-5xl font-bold">
            Welcome to Etihad Airways
          </h1>

          <p className="mt-4 text-lg">
            Experience luxury travel across the world
          </p>

          <button className="mt-6 bg-blue-400 text-black px-8 py-3 rounded">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
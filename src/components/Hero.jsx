function Hero() {
  return (
    <section className="w-full min-h-screen bg-blue-50 flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        <div>
          <p className="text-blue-600 font-semibold mb-4">
            BEST MEDICAL SERVICES
          </p>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-gray-900 mb-6">
            We Help You
            <span className="text-blue-600"> Stay Healthy</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8 leading-8">
            Professional healthcare services with experienced doctors and modern medical facilities.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition">
              Book Appointment
            </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-full hover:bg-blue-600 hover:text-white transition">
              Learn More
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="/hero-bg.jpg"
            alt="doctor"
            className="w-full max-w-lg rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  )
}
export default Hero
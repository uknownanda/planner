import { Button } from "../ui/button";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <div className="bg-gradient-to-b from-gray-900 via-gray-950 to-black text-white pt-20 pb-0">
      {/* Main Title */}
      <h1 className="font-extrabold text-center mt-2 text-3xl sm:text-4xl md:text-5xl text-blue-400 drop-shadow-lg">
        Smart WanderAi
      </h1>

      {/* Hero Section */}
      <div className="flex flex-col md:flex-row items-center md:items-start max-w-7xl mx-auto px-6 gap-10 mt-10 pb-20">
        {/* Left Section */}
        <div className="md:w-1/2 flex flex-col justify-center items-center md:items-start text-center md:text-left gap-6">
          <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl text-orange-400">
            Discover Your Perfect Trip Plan Worldwide
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
            Create your ideal travel itinerary by entering details like your
            destination, duration, budget, and travel companions. We provide
            tailored hotel recommendations and daily plans, ensuring a
            stress-free travel experience.
          </p>

          <Link to="/create-trip">
            <Button className="px-8 py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-xl shadow-lg text-lg transition-transform hover:scale-105">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Right Section */}
        <div className="md:w-1/2 flex justify-center items-center mt-10 md:mt-0 text-center">
          <img
            src="https://res.cloudinary.com/df67zy4wm/image/upload/v1729792396/g5yvu1zajm1s9v5v0vgp.avif"
            alt="Tourist Destination"
            className="w-full h-auto rounded-2xl shadow-2xl object-cover"
          />
        </div>
      </div>

      {/* Feature Sections */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-10">
        <div className="bg-gray-800/60 p-8 rounded-2xl shadow-xl backdrop-blur-md hover:bg-gray-800/80 transition">
          <h3 className="text-2xl font-semibold text-blue-300 mb-2">
            AI Trip Planner
          </h3>
          <p className="text-gray-300">
            Generate personalized itineraries within seconds using AI-powered
            suggestions.
          </p>
        </div>

        <div className="bg-gray-800/60 p-8 rounded-2xl shadow-xl backdrop-blur-md hover:bg-gray-800/80 transition">
          <h3 className="text-2xl font-semibold text-yellow-300 mb-2">
            Hotel Suggestions
          </h3>
          <p className="text-gray-300">
            Get curated hotel recommendations that match your budget and comfort
            preferences.
          </p>
        </div>

        <div className="bg-gray-800/60 p-8 rounded-2xl shadow-xl backdrop-blur-md hover:bg-gray-800/80 transition">
          <h3 className="text-2xl font-semibold text-green-300 mb-2">
            Daily Activity Plans
          </h3>
          <p className="text-gray-300">
            Receive structured day-by-day plans that make your trip smooth and
            exciting.
          </p>
        </div>
      </div>

      {/* ⭐ HOW IT WORKS SECTION ⭐ */}
      <div className="bg-gray-900 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
          How <span className="text-blue-400">WanderAi</span> Works
        </h2>

        <div className="max-w-5xl mx-auto px-6 space-y-10">
          <div className="flex gap-6 items-start">
            <div className="text-3xl text-blue-400 font-bold">1</div>
            <p className="text-gray-300 text-lg">
              Enter your trip details — destination, days, budget & number of
              travelers.
            </p>
          </div>

          <div className="flex gap-6 items-start">
            <div className="text-3xl text-blue-400 font-bold">2</div>
            <p className="text-gray-300 text-lg">
              Our AI analyzes everything and instantly generates a customized
              travel plan.
            </p>
          </div>

          <div className="flex gap-6 items-start">
            <div className="text-3xl text-blue-400 font-bold">3</div>
            <p className="text-gray-300 text-lg">
              View the daily itinerary, hotel suggestions, and explore your
              destination stress-free.
            </p>
          </div>
        </div>
      </div>

      {/* Testimonial Section */}
      <div className="bg-gray-900 py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            What Travelers Say
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto">
            "WanderAi made trip planning incredibly easy and enjoyable. The AI
            suggestions were spot-on, and the daily itinerary saved us hours of
            planning!" — <span className="text-blue-400">Happy Explorer</span>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black py-10 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-gray-300">
          <div>
            <h4 className="text-xl font-bold text-white mb-3">
              Smart WanderAi
            </h4>
            <p>Your AI-powered travel companion for unforgettable journeys.</p>
          </div>

          <div>
            <h4 className="text-xl font-bold text-white mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/create-trip" className="hover:text-white">
                  Create Trip
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold text-white mb-3">
              Stay Connected
            </h4>
            <p>Follow us on social media for updates & travel inspiration.</p>
            <div className="flex gap-4 mt-4">
              <span className="w-8 h-8 bg-gray-700 rounded-full" />
              <span className="w-8 h-8 bg-gray-700 rounded-full" />
              <span className="w-8 h-8 bg-gray-700 rounded-full" />
            </div>
          </div>
        </div>
        <p className="text-center text-gray-600 mt-10 text-sm">
          © {new Date().getFullYear()} Smart WanderAi. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

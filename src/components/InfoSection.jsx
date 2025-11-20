/* eslint-disable react/prop-types */
import { IoIosSend } from "react-icons/io";
import { Button } from "./ui/button";

function InfoSection({ trip }) {
  if (!trip || !trip.userSelection) {
    return (
      <div className="text-gray-300 bg-black/30 p-4 rounded-lg">Loading...</div>
    );
  }

  const { location, days, budget, traveller } = trip.userSelection;

  return (
    <div className="pt-16 bg-gradient-to-b from-zinc-900 via-zinc-800 to-black text-white rounded-b-3xl shadow-xl overflow-hidden">
      {/* Header Image */}
      <div className="relative">
        <img
          src="https://res.cloudinary.com/df67zy4wm/image/upload/v1729792396/g5yvu1zajm1s9v5v0vgp.avif"
          className="h-[340px] w-full object-cover opacity-90"
          alt="Trip cover"
        />

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>

        {/* Location Title */}
        <h2 className="absolute bottom-5 left-6 text-3xl font-bold drop-shadow-lg">
          {location}
        </h2>
      </div>

      {/* Trip Details */}
      <div className="flex justify-between items-center px-6 py-6">
        <div className="flex flex-col gap-4">
          <div className="flex gap-3 flex-wrap">
            <div className="px-4 py-2 rounded-full bg-zinc-800/70 backdrop-blur-md text-sm shadow-md border border-white/10">
              📅 <span className="font-medium">{days} Days</span>
            </div>

            <div className="px-4 py-2 rounded-full bg-zinc-800/70 backdrop-blur-md text-sm shadow-md border border-white/10">
              💸 <span className="font-medium">{budget}</span>
            </div>

            <div className="px-4 py-2 rounded-full bg-zinc-800/70 backdrop-blur-md text-sm shadow-md border border-white/10">
              🍾 <span className="font-medium">{traveller} Travellers</span>
            </div>
          </div>
        </div>

        {/* Send Button */}
        <Button className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg rounded-full p-4">
          <IoIosSend className="text-xl" />
        </Button>
      </div>
    </div>
  );
}

export default InfoSection;

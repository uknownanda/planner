// PlacesToVisit (Dark Theme Fully Fixed)
import React from "react";
import PlaceCardItem from "./PlaceCardItem";

function unwrapMapValue(obj) {
  if (!obj) return null;
  return obj.mapValue?.fields || obj;
}

function unwrapArrayValue(arr) {
  if (!arr) return null;
  if (Array.isArray(arr)) return arr;
  return arr.arrayValue?.values || null;
}

export default function PlacesToVisit({ trip }) {
  if (!trip || !trip.tripData) {
    return (
      <div className="text-gray-300 bg-black/40 p-3 rounded-lg">Loading...</div>
    );
  }

  // trip.tripData is an array → use first element
  const first = Array.isArray(trip.tripData) ? trip.tripData[0] : trip.tripData;
  const root = unwrapMapValue(first);

  // Your real data uses: itinerary (lowercase)
  const itinerary = unwrapMapValue(root.itinerary);

  if (!itinerary) {
    return (
      <div className="text-red-400 bg-black/30 p-3 rounded-lg">
        No itinerary found
      </div>
    );
  }

  // Extract sorted day keys: day1, day2, day3...
  const dayKeys = Object.keys(itinerary)
    .filter((key) => /^day\d+$/i.test(key)) // lowercase days
    .sort(
      (a, b) => Number(a.replace(/\D/g, "")) - Number(b.replace(/\D/g, ""))
    );

  return (
    <div className="mt-10 bg-gradient-to-b from-black via-zinc-900 to-black p-6 rounded-3xl shadow-xl text-white">
      <h2 className="font-bold text-2xl mb-4">📍 Places to Visit</h2>

      {dayKeys.map((dayKey) => {
        const dayObj = unwrapMapValue(itinerary[dayKey]);

        // Your actual key is: locations (lowercase)
        const locations = unwrapArrayValue(dayObj?.locations) || [];

        return (
          <div
            key={dayKey}
            className="mb-8 bg-zinc-900/40 border border-white/10 p-5 rounded-2xl shadow-md backdrop-blur"
          >
            <h2 className="text-xl font-semibold text-purple-300 mb-4">
              Day {dayKey.replace(/\D/g, "")}
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              {locations.length > 0 ? (
                locations.map((loc, idx) => (
                  <PlaceCardItem key={idx} place={unwrapMapValue(loc)} />
                ))
              ) : (
                <p className="text-gray-400">No places found for this day.</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

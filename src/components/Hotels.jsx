// DARK THEME FIXED HOTELS COMPONENT (MATCHES YOUR FIRESTORE STRUCTURE)

import { Link } from "react-router-dom";

// ---------------- Helpers ------------------

function getValue(field) {
  if (!field) return null;
  if (typeof field === "string" || typeof field === "number") return field;
  if (field.stringValue !== undefined) return field.stringValue;
  if (field.doubleValue !== undefined) return field.doubleValue;
  if (field.integerValue !== undefined) return field.integerValue;
  return null;
}

function unwrapMapValue(obj) {
  if (!obj) return null;
  return obj.mapValue?.fields || obj;
}

function unwrapArrayValue(arr) {
  if (!arr) return null;
  if (Array.isArray(arr)) return arr;
  return arr.arrayValue?.values || null;
}

// ---------------- Normalize Hotel ------------------

function normalizeHotelEntry(hRaw) {
  const fields = unwrapMapValue(hRaw);

  return {
    name: getValue(fields.HotelName) || "Unnamed Hotel",
    address:
      getValue(fields.Hotel_address) ||
      getValue(fields.Address) ||
      "Address not available",

    price: getValue(fields.Price) || "N/A",
    rating: getValue(fields.rating) || "N/A",

    image: getValue(fields.hotel_image_url) || null,

    geo: fields.geo_coordinates
      ? {
          latitude: getValue(unwrapMapValue(fields.geo_coordinates)?.latitude),
          longitude: getValue(
            unwrapMapValue(fields.geo_coordinates)?.longitude
          ),
        }
      : null,
  };
}

// ---------------- Extract Hotels (CORRECT VERSION) ------------------

function extractHotelsFromTripData(tripData) {
  if (!tripData) return null;

  // tripData is array → use first item
  const first = Array.isArray(tripData) ? tripData[0] : tripData;
  const root = unwrapMapValue(first);

  // your hotels are here: hotel_options
  const hotelsRaw = unwrapArrayValue(root.hotel_options);

  if (!hotelsRaw) return null;

  return hotelsRaw.map((h) => normalizeHotelEntry(h));
}

// ---------------- Hotels UI ------------------

export default function Hotels({ trip }) {
  if (!trip) return <div className="text-gray-300">Loading trip...</div>;

  const hotels = extractHotelsFromTripData(trip.tripData);

  const fallbackImages = [
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    "https://images.unsplash.com/photo-1501117716987-c8e1ecb210dd",
    "https://images.unsplash.com/photo-1551918120-9739cb430c6a",
  ];

  if (!hotels || hotels.length === 0) {
    return (
      <div className="mt-5 text-white">
        <h2 className="text-xl font-bold mb-2">Hotel Recommendations</h2>
        <p className="text-red-400">⚠️ No hotel data found</p>
      </div>
    );
  }

  return (
    <div className="mt-8 bg-gradient-to-b from-zinc-900 via-black to-zinc-950 text-white p-4 rounded-2xl shadow-xl">
      <h2 className="font-bold text-2xl mb-4">🏨 Hotel Recommendations</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {hotels.map((h, idx) => (
          <Link
            key={idx}
            to={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${h.name}, ${h.address}`
            )}`}
            target="_blank"
          >
            <div className="group rounded-2xl overflow-hidden bg-zinc-800 shadow-lg hover:scale-105 transition-all duration-300 border border-white/10">
              <img
                src={h.image || fallbackImages[idx % fallbackImages.length]}
                alt={h.name}
                className="w-full h-44 object-cover group-hover:opacity-90"
              />

              <div className="p-4 flex flex-col gap-1">
                <h2 className="font-semibold text-lg group-hover:text-purple-400 transition">
                  {h.name}
                </h2>
                <p className="text-sm text-gray-300">📍 {h.address}</p>
                <p className="text-sm text-purple-300">💰 {h.price}</p>
                <p className="text-sm text-yellow-300">⭐ {h.rating}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

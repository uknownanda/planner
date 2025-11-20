/* eslint-disable react/prop-types */
import React from "react";
import { Link } from "react-router-dom";

function getValue(field) {
  if (!field) return null;
  if (typeof field === "string") return field;
  if (field.stringValue !== undefined) return field.stringValue;
  if (field.doubleValue !== undefined) return field.doubleValue;
  if (field.integerValue !== undefined) return field.integerValue;
  return null;
}

// Fallback random images
const fallbackPlaceImages = [
  "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
];

function PlaceCardItem({ place }) {
  const fields = place || {};

  // ✅ Correct Firestore keys
  const name =
    getValue(fields.placeName) || getValue(fields.PlaceName) || "Unknown Place";

  const details =
    getValue(fields.Place_Details) ||
    getValue(fields.PlaceDetails) ||
    "No details available";

  const travelTime =
    getValue(fields.Time_to_travel) || getValue(fields.TravelTime) || "N/A";

  const price =
    getValue(fields.ticket_Pricing) || getValue(fields.ticketPricing) || "N/A";

  const rating = getValue(fields.rating) || "N/A";

  const image =
    getValue(fields.Place_Image_Url) ||
    getValue(fields.PlaceImageUrl) ||
    fallbackPlaceImages[Math.floor(Math.random() * fallbackPlaceImages.length)];

  return (
    <Link
      to={
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(name)
      }
      target="_blank"
    >
      <div className="bg-zinc-900/80 border border-white/10 rounded-2xl p-4 mt-4 flex gap-4 hover:scale-105 transition-all hover:shadow-xl cursor-pointer backdrop-blur">
        {/* Image */}
        <img
          src={image}
          className="w-[130px] h-[130px] rounded-xl object-cover shadow-lg"
          alt={name}
          onError={(e) => {
            e.target.src =
              fallbackPlaceImages[
                Math.floor(Math.random() * fallbackPlaceImages.length)
              ];
          }}
        />

        {/* Text Section */}
        <div className="flex flex-col justify-between text-white w-full">
          <div>
            <h2 className="font-semibold text-lg mb-1">{name}</h2>
            <p className="text-sm text-gray-300">{details}</p>
          </div>

          <div className="mt-3">
            <p className="text-purple-300 font-medium">🕖 {travelTime}</p>
            <p className="text-yellow-300 text-sm">⭐ {rating}</p>
            <p className="text-teal-300 text-sm">🎫 {price}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PlaceCardItem;

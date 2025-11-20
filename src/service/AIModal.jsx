import { GoogleGenerativeAI } from "@google/generative-ai";

// 1) fix env var name
const apiKey = import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY;
if (!apiKey) {
  throw new Error("Missing VITE_GOOGLE_GEMINI_AI_API_KEY in environment");
}

const genAI = new GoogleGenerativeAI(apiKey);

// 2) request the model and explicitly set apiVersion to v1beta
const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
  apiVersion: "v1beta", // <- important for some gemini-1.5 models
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  responseMimeType: "application/json",
};

export const chatSession = model.startChat({
  generationConfig,
  history: [
    {
      role: "user",
      parts: [
        {
          text: "Generate Travel Plan for Location: Las Vegas, for 3 Days for Couple with a Cheap budget, Give me a Hotels options list with HotelName, Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, ticket Pricing,rating, Time to travel each of the location for 3 days with each day plan with best time to visit and starting time and ending time in JSON format.",
        },
      ],
    },
    // you can include model messages as well; keep them small if you send large JSON
  ],
});

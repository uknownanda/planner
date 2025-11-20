import { useState, useEffect } from "react";
import { AI_PROMPT, travel } from "../constants/options";
import { selectTravelList } from "../constants/selectTravelList";
import { toast } from "sonner";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { chatSession } from "@/service/AIModal";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "@/service/firebaseConfig";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";

function CreateTrip() {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
    });
    return () => unsubscribe();
  }, []);

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const GenerateTrip = async () => {
    const days = parseInt(formData.days, 10);

    if (!isAuthenticated) {
      toast.error("You must be logged in to generate a trip.");
      return;
    }

    if (
      !formData.days ||
      !formData.location ||
      !formData.budget ||
      !formData.traveller
    ) {
      toast.error("Please fill all details.");
      return;
    }

    if (days > 5) {
      toast.error("Trip duration must be 5 days or less.");
      return;
    }

    const FINAL_PROMPT = AI_PROMPT.replace("{location}", formData.location)
      .replace("{days}", formData.days)
      .replace("{traveller}", formData.traveller)
      .replace("{budget}", formData.budget);

    setLoading(true);

    try {
      const result = await chatSession.sendMessage(FINAL_PROMPT);
      SaveAiTrip(result.response.text());
    } catch (error) {
      console.error(error);
      toast.error("Failed to generate the trip.");
    } finally {
      setLoading(false);
    }
  };

  const SaveAiTrip = async (TripData) => {
    const docId = Date.now().toString();

    try {
      await setDoc(doc(db, "AITrips", docId), {
        userSelection: formData,
        tripData: JSON.parse(TripData),
        id: docId,
      });

      toast.success("Trip saved successfully!");
      navigate(`/view-trip/${docId}`);
    } catch (error) {
      console.error(error);
      toast.error("Error saving trip.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-6 md:px-32 lg:px-56 pt-20 pb-20">
      <h2 className="font-extrabold text-4xl text-purple-300 drop-shadow-lg">
        Create Your Dream Trip ✨
      </h2>
      <p className="mt-3 text-gray-400 text-lg">
        Tell us your travel preferences, and WanderAi will craft a perfect
        travel plan.
      </p>

      {/* Destination */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-3">Destination 🌍</h2>
        <input
          type="text"
          placeholder="Enter your destination"
          className="w-full p-3 bg-zinc-800 border border-white/10 rounded-xl outline-none text-white placeholder-gray-500 focus:border-purple-500 transition"
          onChange={(e) => handleInputChange("location", e.target.value)}
        />
      </div>

      {/* Days */}
      <div className="mt-6">
        <h2 className="text-xl font-semibold mb-3">
          Trip Duration (Max 5 days) ⏳
        </h2>
        <input
          type="number"
          placeholder="Ex. 3"
          className="w-full p-3 bg-zinc-800 border border-white/10 rounded-xl outline-none text-white placeholder-gray-500 focus:border-purple-500 transition"
          onChange={(e) => handleInputChange("days", e.target.value)}
        />
      </div>

      {/* Travel Budget */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-3">Travel Budget 💸</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {travel.map((each) => (
            <div
              key={each.id}
              onClick={() => handleInputChange("budget", each.title)}
              className={`rounded-xl overflow-hidden cursor-pointer transition-transform hover:scale-105 shadow-lg border ${
                formData.budget === each.title
                  ? "border-purple-500 bg-zinc-800"
                  : "border-white/10 bg-zinc-900"
              }`}
            >
              <img src={each.url} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h2 className="font-semibold text-lg">{each.title}</h2>
                <p className="text-gray-400 text-sm">{each.Description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Travel Companions */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-3">Traveling With? 👥</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {selectTravelList.map((each) => (
            <div
              key={each.id}
              onClick={() => handleInputChange("traveller", each.people)}
              className={`p-6 rounded-xl cursor-pointer shadow-lg transition-transform hover:scale-105 border ${
                formData.traveller === each.people
                  ? "border-purple-500 bg-zinc-800"
                  : "border-white/10 bg-zinc-900"
              }`}
            >
              <span className="text-4xl">{each.icon}</span>
              <h2 className="text-xl font-semibold mt-2">{each.title}</h2>
              <p className="text-gray-400 text-sm">{each.description}</p>
              <p className="text-gray-400 text-sm">{each.people} people</p>
            </div>
          ))}
        </div>
      </div>

      {/* Generate Button */}
      <div className="mt-10 flex justify-end">
        <button
          onClick={GenerateTrip}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-xl flex items-center gap-2 shadow-xl transition disabled:opacity-50"
        >
          {loading ? (
            <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />
          ) : (
            "Generate Trip 🚀"
          )}
        </button>
      </div>
    </div>
  );
}

export default CreateTrip;

import Hotels from "@/components/Hotels";
import InfoSection from "@/components/InfoSection";
import PlacesToVisit from "@/components/PlacesToVisit";
import { db } from "@/service/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "sonner";

function ViewTrip() {
  const { tripId } = useParams();
  const [trip, setTrip] = useState([]);

  useEffect(() => {
    tripId && GetTripData();
  }, [tripId]);

  const GetTripData = async () => {
    const docRef = doc(db, "AITrips", tripId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      console.log("Document:", docSnap.data());
      setTrip(docSnap.data());
    } else {
      console.log("No Such Document");
      toast("No trip Found!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white px-6 md:px-20 lg:px-36 xl:px-52 py-10">
      {/* Trip Header Section */}
      <InfoSection trip={trip} />

      {/* Recommended Hotels */}
      <div className="mt-10">
        <Hotels trip={trip} />
      </div>

      {/* Daily Plan / Itinerary */}
      <div className="mt-10">
        <PlacesToVisit trip={trip} />
      </div>
    </div>
  );
}

export default ViewTrip;

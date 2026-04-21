import { useState } from "react";
import api from "../services/api";

export default function Ride() {
  const [loading, setLoading] = useState(false);

  const endRide = async () => {
    setLoading(true);

    const bookingId = localStorage.getItem("bookingId");

    await api.post("/booking/end", { bookingId });

    setLoading(false);
    alert("Ride completed");
  };

  return (
    <div>
      <h2>Ride in Progress</h2>
      <button onClick={endRide} disabled={loading}>
        End Ride
      </button>
    </div>
  );
}
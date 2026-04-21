import { useEffect, useState } from "react";
import api from "../services/api";

export default function Home() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;

      const res = await api.get(`/vehicles?lat=${latitude}&lng=${longitude}`);
      setVehicles(res.data);
    });
  }, []);

  return (
    <div>
      <h2>Nearby EVs</h2>
      {vehicles.map((v) => (
        <div key={v.id}>
          <p>Battery: {v.battery}%</p>
          <p>₹{v.price_per_min}/min</p>
          <button onClick={() => startRide(v.id)}>Ride</button>
        </div>
      ))}
    </div>
  );
}

async function startRide(vehicleId) {
  const res = await api.post("/booking/start", {
    userId: "demo-user",
    vehicleId,
  });

  localStorage.setItem("bookingId", res.data.bookingId);
  alert("Ride started");
}
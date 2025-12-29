import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useEffect, useMemo, useState } from "react";

// Fix brands that are recognised
const BRANDS = ["Life Fitness", "Precor", "Hammer Strength", "Panatta"];

const MACHINES = [
  // Life Fitness
  { id: "life_fitness_lateral_raise", brand: "Life Fitness", name: "Lateral Raise Machine" },
  { id: "life_fitness_hack_squat", brand: "Life Fitness", name: "Hack Squat" },
  { id: "life_fitness_tbar_row", brand: "Life Fitness", name: "T-Bar Row" },
  { id: "life_fitness_preacher_curl", brand: "Life Fitness", name: "Preacher Curl" },
  { id: "life_fitness_smith_machine", brand: "Life Fitness", name: "Smith Machine" },

  // Precor
  { id: "precor_lateral_raise", brand: "Precor", name: "Lateral Raise" },
  { id: "precor_hack_squat", brand: "Precor", name: "Hack Squat" },
  { id: "precor_tbar_row", brand: "Precor", name: "T-Bar Row" },
  { id: "precor_preacher_curl", brand: "Precor", name: "Preacher Curl" },
  { id: "precor_smith_machine", brand: "Precor", name: "Smith Machine" },

  // Hammer Strength
  { id: "hammer_strength_lateral_raise", brand: "Hammer Strength", name: "Lateral Raise" },
  { id: "hammer_strength_hack_squat", brand: "Hammer Strength", name: "Hack Squat" },
  { id: "hammer_strength_tbar_row", brand: "Hammer Strength", name: "T-Bar Row" },
  { id: "hammer_strength_preacher_curl", brand: "Hammer Strength", name: "Preacher Curl" },
  { id: "hammer_strength_smith_machine", brand: "Hammer Strength", name: "Smith Machine" },

  // Panatta
  { id: "panatta_lateral_raise", brand: "Panatta", name: "Lateral Raise" },
  { id: "panatta_hack_squat", brand: "Panatta", name: "Hack Squat" },
  { id: "panatta_tbar_row", brand: "Panatta", name: "T-Bar Row" },
  { id: "panatta_preacher_curl", brand: "Panatta", name: "Preacher Curl" },
  { id: "panatta_smith_machine", brand: "Panatta", name: "Smith Machine" },
];

const EQUIPMENT = [
  {
    id: "machine_lateral_raise",
    label: "Machine Lateral Raise",
    category: "Shoulders",
  },
  {
    id: "hack_squat",
    label: "Hack Squat Machine",
    category: "Legs",
  },
  {
    id: "tbar_row",
    label: "T-Bar Row",
    category: "Back",
  },
  {
    id: "preacher_curl",
    label: "Preacher Curl Machine",
    category: "Arms",
  },
  {
    id: "smith_machine",
    label: "Smith Machine",
    category: "Compound",
  },
];

const gyms = [
  {
    id: "bugis",
    name: "Anytime Fitness Bugis",
    lat: 1.2996,
    lng: 103.8554,
    equipment: {
      machine_lateral_raise: "HAS",
      hack_squat: "UNKNOWN",
      tbar_row: "HAS",
      preacher_curl: "HAS",
      smith_machine: "HAS",
    },
  },
  {
    id: "orchard",
    name: "Anytime Fitness Orchard",
    lat: 1.3048,
    lng: 103.8318,
    equipment: {
      machine_lateral_raise: "DOESNT_HAVE",
      hack_squat: "HAS",
      tbar_row: "UNKNOWN",
      preacher_curl: "UNKNOWN",
      smith_machine: "HAS",
    },
  },
  {
    id: "clementi",
    name: "Anytime Fitness Clementi",
    lat: 1.3151,
    lng: 103.7649,
    equipment: {
      machine_lateral_raise: "HAS",
      hack_squat: "DOESNT_HAVE",
      tbar_row: "HAS",
      preacher_curl: "UNKNOWN",
      smith_machine: "UNKNOWN",
    },
  },
  {
    id: "bedok",
    name: "Anytime Fitness Bedok",
    lat: 1.3246,
    lng: 103.9302,
    equipment: {
      machine_lateral_raise: "HAS",
      hack_squat: "HAS",
      tbar_row: "HAS",
      preacher_curl: "HAS",
      smith_machine: "HAS",
    },
  },
  {
    id: "buona_vista",
    name: "Anytime Fitness Buona Vista",
    lat: 1.3076,
    lng: 103.7897,
    equipment: {
      machine_lateral_raise: "DOESNT_HAVE",
      hack_squat: "DOESNT_HAVE",
      tbar_row: "DOESNT_HAVE",
      preacher_curl: "HAS",
      smith_machine: "HAS",
    },
  },
  {
    id: "west_coast",
    name: "Anytime Fitness West Coast",
    lat: 1.3079,
    lng: 103.7594,
    equipment: {
      machine_lateral_raise: "DOESNT_HAVE",
      hack_squat: "DOESNT_HAVE",
      tbar_row: "DOESNT_HAVE",
      preacher_curl: "HAS",
      smith_machine: "HAS",
    },
  },
  {
    id: "tampines",
    name: "Anytime Fitness Tampines",
    lat: 1.3530,
    lng: 103.9451,
    equipment: {
      machine_lateral_raise: "HAS",
      hack_squat: "DOESNT_HAVE",
      tbar_row: "HAS",
      preacher_curl: "UNKNOWN",
      smith_machine: "UNKNOWN",
    },
  },

];

function passesMustHaves(gym, mustHaves) {
  // If gym explicitly DOESNT_HAVE any must-have → fail
  for (const eqId of mustHaves) {
    if (gym.equipment?.[eqId] === "DOESNT_HAVE") return false;
  }
  return true; // HAS or UNKNOWN are allowed for now
}

export default function App() {
  const [center, setCenter] = useState({ lat: 1.3521, lng: 103.8198 });
  const [mustHaves, setMustHaves] = useState(new Set());

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
  });

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setCenter({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }),
      () => {}
    );
  }, []);

  const visibleGyms = useMemo(() => {
    return gyms.filter((g) => passesMustHaves(g, mustHaves));
  }, [mustHaves]);

  function toggleMustHave(id) {
    setMustHaves((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  if (!isLoaded) return <div>Loading map...</div>;

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw" }}>
      {/* Left panel: filters */}
      <div
        style={{
          width: 320,
          padding: 16,
          borderRight: "1px solid #ddd",
          overflowY: "auto",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
        }}
      >
        <h2 style={{ marginTop: 0 }}>Must-have machines</h2>
        <p style={{ marginTop: 0, color: "#555", fontSize: 14 }}>
          We’ll hide outlets that explicitly <b>don’t have</b> your must-haves.
          Outlets with <b>unknown</b> status still show for now.
        </p>

        {EQUIPMENT.map((e) => (
          <label
            key={e.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 0",
              cursor: "pointer",
            }}
          >
            <input
              type="checkbox"
              checked={mustHaves.has(e.id)}
              onChange={() => toggleMustHave(e.id)}
            />
            <span>{e.label}</span>
          </label>
        ))}

        <hr style={{ margin: "16px 0" }} />

        <div style={{ fontSize: 14 }}>
          Showing <b>{visibleGyms.length}</b> outlets
        </div>
      </div>

      {/* Right panel: map */}
      <div style={{ flex: 1 }}>
        <GoogleMap
          center={center}
          zoom={12}
          mapContainerStyle={{ width: "100%", height: "100%" }}
        >
          {visibleGyms.map((g) => (
            <Marker
              key={g.id}
              position={{ lat: g.lat, lng: g.lng }}
              title={g.name}
            />
          ))}
        </GoogleMap>
      </div>
    </div>
  );
}
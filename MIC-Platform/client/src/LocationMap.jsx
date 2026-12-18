import React, { useState } from "react";

const areasByCity = {
  Ahmedabad: ["All Areas", "Navrangpura", "Satellite", "Bopal", "Maninagar", "SG Highway", "Vastrapur"],
  Gandhinagar: ["All Areas", "Sector 21", "Kudasan", "Infocity", "Sargasan"],
  Surat: ["All Areas", "Adajan", "Vesu", "Varachha", "Katargam"],
  Vadodara: ["All Areas", "Alkapuri", "Sayajigunj", "Manjalpur", "Gotri"]
};

const localWorkersWithDistance = [
  { id: 1, name: "Rahul Sharma", job: "Electrician", city: "Ahmedabad", area: "Navrangpura", distance: "1.2 km", eta: "8 mins", rating: "4.8", price: "₹300 onwards", phone: "9876543210", live: true, image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600" },
  { id: 2, name: "Amit Patel", job: "Plumber", city: "Ahmedabad", area: "Satellite", distance: "2.4 km", eta: "14 mins", rating: "4.7", price: "₹250 onwards", phone: "9876543211", live: true, image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=600" },
  { id: 3, name: "Neha Patel", job: "Tailor", city: "Ahmedabad", area: "Maninagar", distance: "3.1 km", eta: "18 mins", rating: "4.8", price: "₹150 onwards", phone: "9876543214", live: true, image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?w=600" },
  { id: 4, name: "Riya Patel", job: "Beauty & Makeup", city: "Ahmedabad", area: "Bopal", distance: "4.0 km", eta: "22 mins", rating: "4.9", price: "₹600 onwards", phone: "9876543220", live: true, image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600" },
  { id: 5, name: "Karan Shah", job: "Carpenter", city: "Gandhinagar", area: "Kudasan", distance: "1.5 km", eta: "10 mins", rating: "4.9", price: "₹500 onwards", phone: "9876543212", live: true, image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600" },
  { id: 6, name: "Pooja Verma", job: "Beautician", city: "Surat", area: "Vesu", distance: "1.8 km", eta: "12 mins", rating: "4.9", price: "₹500 onwards", phone: "9876543215", live: true, image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600" },
  { id: 7, name: "Imran Khan", job: "AC Repair", city: "Vadodara", area: "Alkapuri", distance: "2.0 km", eta: "11 mins", rating: "4.8", price: "₹400 onwards", phone: "9876543217", live: true, image: "https://www.aerocooljaipur.in/technician.png" }
];

export default function LocationMap({ onBookWorker }) {
  const [selectedCity, setSelectedCity] = useState("Ahmedabad");
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [maxDistance, setMaxDistance] = useState(10);
  const [gpsStatus, setGpsStatus] = useState("Showing services near Ahmedabad, Gujarat");
  const [focusedWorker, setFocusedWorker] = useState(null);

  const handleDetectGPS = () => {
    setGpsStatus("📡 Detecting your live GPS location...");
    if (!navigator.geolocation) {
      setGpsStatus("📍 Location set to Ahmedabad, Gujarat");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lng = pos.coords.longitude.toFixed(4);
        setGpsStatus(`✅ Live GPS Active (${lat}, ${lng}) • Ahmedabad`);
        setSelectedCity("Ahmedabad");
        setSelectedArea("All Areas");
      },
      () => {
        setGpsStatus("📍 Location set to Ahmedabad, Gujarat (Default)");
      }
    );
  };

  const mapQuery = encodeURIComponent(
    focusedWorker
      ? `${focusedWorker.area}, ${focusedWorker.city}, Gujarat`
      : selectedArea === "All Areas"
      ? `${selectedCity}, Gujarat`
      : `${selectedArea}, ${selectedCity}, Gujarat`
  );

  const filteredPartners = localWorkersWithDistance.filter((w) => {
    const cityMatch = w.city === selectedCity;
    const areaMatch = selectedArea === "All Areas" || w.area === selectedArea;
    const distMatch = parseFloat(w.distance) <= maxDistance;
    return cityMatch && areaMatch && distMatch;
  });

  return (
    <section className="section page-section">
      {/* Header */}
      <div className="section-heading">
        <div>
          <span className="eyebrow">📍 LIVE MAP & NEARBY RADAR</span>
          <h2>Find Service Partners Near You</h2>
          <p>{gpsStatus}</p>
        </div>
        <button className="primary-btn" onClick={handleDetectGPS}>
          🎯 Detect My Live Location
        </button>
      </div>

      {/* Filter Bar */}
      <div
        style={{
          background: "var(--white)",
          border: "1px solid var(--border)",
          borderRadius: "16px",
          padding: "18px",
          marginBottom: "22px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "14px",
          alignItems: "center"
        }}
      >
        <div>
          <label style={{ fontSize: "11px", fontWeight: "700", color: "var(--dark)", display: "block", marginBottom: "5px" }}>
            Select City
          </label>
          <select
            value={selectedCity}
            onChange={(e) => {
              setSelectedCity(e.target.value);
              setSelectedArea("All Areas");
              setFocusedWorker(null);
            }}
            style={{ width: "100%", padding: "10px", borderRadius: "9px", border: "1px solid var(--border)" }}
          >
            {Object.keys(areasByCity).map((city) => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ fontSize: "11px", fontWeight: "700", color: "var(--dark)", display: "block", marginBottom: "5px" }}>
            Select Area / Landmark
          </label>
          <select
            value={selectedArea}
            onChange={(e) => {
              setSelectedArea(e.target.value);
              setFocusedWorker(null);
            }}
            style={{ width: "100%", padding: "10px", borderRadius: "9px", border: "1px solid var(--border)" }}
          >
            {areasByCity[selectedCity].map((area) => (
              <option key={area} value={area}>{area}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ fontSize: "11px", fontWeight: "700", color: "var(--dark)", display: "block", marginBottom: "5px" }}>
            Distance Radius: Within {maxDistance} km
          </label>
          <input
            type="range"
            min="1"
            max="15"
            value={maxDistance}
            onChange={(e) => setMaxDistance(Number(e.target.value))}
            style={{ width: "100%", accentColor: "var(--dusty)" }}
          />
        </div>
      </div>

      {/* Split Layout: Live Interactive Map + Nearby Partners List */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "22px",
          alignItems: "start"
        }}
      >
        {/* Left: Interactive Google Map */}
        <div
          style={{
            background: "var(--white)",
            border: "1px solid var(--border)",
            borderRadius: "18px",
            overflow: "hidden",
            boxShadow: "var(--shadow)"
          }}
        >
          <div style={{ padding: "14px 18px", background: "var(--pink)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <strong style={{ color: "var(--dark)", fontSize: "13px" }}>
              🗺️ Live Map: {focusedWorker ? `${focusedWorker.name} (${focusedWorker.area})` : `${selectedArea}, ${selectedCity}`}
            </strong>
            <span className="reel-tag">{filteredPartners.length} Nearby</span>
          </div>

          <iframe
            title="MIC Live Location Map"
            width="100%"
            height="380"
            style={{ border: 0, display: "block" }}
            loading="lazy"
            src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
          />
        </div>

        {/* Right: Nearby Service Partners Cards */}
        <div style={{ display: "grid", gap: "14px" }}>
          {filteredPartners.length === 0 ? (
            <div className="empty-state">
              <h3>No partners in this exact area</h3>
              <p>Try selecting "All Areas" or increasing distance radius.</p>
            </div>
          ) : (
            filteredPartners.map((worker) => (
              <div
                key={worker.id}
                style={{
                  background: "var(--white)",
                  border: focusedWorker?.id === worker.id ? "2px solid var(--dusty)" : "1px solid var(--border)",
                  borderRadius: "16px",
                  padding: "16px",
                  display: "flex",
                  gap: "14px",
                  alignItems: "center",
                  boxShadow: "0 4px 14px rgba(119, 68, 88, 0.05)"
                }}
              >
                <img
                  src={worker.image}
                  alt={worker.name}
                  style={{ width: "74px", height: "74px", borderRadius: "14px", objectFit: "cover" }}
                />

                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "4px" }}>
                    <span className="reel-tag">{worker.job}</span>
                    <span className="reel-tag" style={{ background: "#dcfce7", color: "#15803d" }}>
                      📍 {worker.distance} • {worker.eta}
                    </span>
                  </div>
                  <h3 style={{ color: "var(--dark)", fontSize: "15px", margin: "2px 0" }}>{worker.name}</h3>
                  <p style={{ fontSize: "11px" }}>
                    {worker.area}, {worker.city} • ⭐ {worker.rating} • <b>{worker.price}</b>
                  </p>

                  <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
                    <button
                      className="outline-btn small-btn"
                      onClick={() => setFocusedWorker(worker)}
                    >
                      🗺️ Show on Map
                    </button>
                    <a className="outline-btn small-btn" href={`tel:${worker.phone}`}>
                      📞 Call
                    </a>
                    <button
                      className="primary-btn small-btn"
                      onClick={() => onBookWorker && onBookWorker(worker)}
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
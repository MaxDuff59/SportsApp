// src/components/StadiumMap.jsx
import React, { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

const defaultIcon = L.icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Helper: make Leaflet recalc size after mount (useful in tabs/grids)
function InvalidateSizeOnce() {
  const map = useMap();
  useEffect(() => {
    // next tick so container has a layout
    setTimeout(() => map.invalidateSize(), 0);
  }, [map]);
  return null;
}

// Helper: fly/set view when lat/lng change
function FlyTo({ lat, lng, zoom }) {
  const map = useMap();
  useEffect(() => {
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      map.setView([lat, lng], zoom, { animate: true });
    }
  }, [lat, lng, zoom, map]);
  return null;
}

export default function StadiumMap({ lat, lng, label }) {
  // Coerce to numbers in case API gives strings
  const latNum = typeof lat === "string" ? parseFloat(lat) : lat;
  const lngNum = typeof lng === "string" ? parseFloat(lng) : lng;

  if (!Number.isFinite(latNum) || !Number.isFinite(lngNum)) {
    return <div style={{ padding: 12, color: "#666" }}>No coordinates available.</div>;
  }

  const zoom = 12;

  return (
    <div style={{ width: "100%", height: 400, borderRadius: 12, overflow: "hidden" }}>
      <MapContainer
        center={[latNum, lngNum]}
        zoom={zoom}
        scrollWheelZoom={false}
        style={{ width: "100%", height: "100%" }}   // ✅ full size
      >
        <InvalidateSizeOnce />
        <FlyTo lat={latNum} lng={lngNum} zoom={zoom} />

        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <Marker position={[latNum, lngNum]} icon={defaultIcon}>
          <Popup>{label}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

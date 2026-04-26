"use client";
import { useEffect, useRef } from "react";
import { destinations, categoryColors, categoryLabels } from "@/lib/data";

export default function DestinationsMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (typeof window === "undefined" || mapInstanceRef.current) return;

    import("leaflet").then((L) => {
      if (!mapRef.current || mapInstanceRef.current) return;

      const map = L.map(mapRef.current, {
        center: [10.45, 123.95],
        zoom: 10,
        zoomControl: true,
        scrollWheelZoom: false,
      });

      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      destinations.forEach((dest) => {
        const color = categoryColors[dest.category] || "#0a6e8a";

        const icon = L.divIcon({
          className: "",
          html: `<div style="
            width: 36px; height: 36px; border-radius: 50% 50% 50% 0;
            background: ${color}; border: 2px solid white;
            transform: rotate(-45deg);
            box-shadow: 0 2px 8px rgba(0,0,0,0.25);
            display: flex; align-items: center; justify-content: center;
          ">
            <div style="transform: rotate(45deg); color: white; font-size: 14px; line-height: 1;">●</div>
          </div>`,
          iconSize: [36, 36],
          iconAnchor: [18, 36],
          popupAnchor: [0, -38],
        });

        const popup = L.popup({
          maxWidth: 220,
          className: "cebu-popup",
        }).setContent(`
          <div style="font-family: DM Sans, sans-serif; padding: 4px 2px;">
            <div style="font-size: 14px; font-weight: 500; color: #0f1c2e; margin-bottom: 4px;">${dest.name}</div>
            <div style="font-size: 11px; color: ${color}; font-weight: 500; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.05em;">
              ${categoryLabels[dest.category] || dest.category}
            </div>
            <div style="font-size: 12px; color: #6b7280; line-height: 1.4;">${dest.description}</div>
          </div>
        `);

        L.marker([dest.lat, dest.lng], { icon }).addTo(map).bindPopup(popup);
      });
    });

    return () => {
      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapRef}
      className="w-full h-[500px] rounded-2xl overflow-hidden border border-gray-200"
      style={{ zIndex: 0 }}
    />
  );
}

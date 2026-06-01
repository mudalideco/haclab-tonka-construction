"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { DivIcon } from "leaflet";
import { useState, useEffect, useSyncExternalStore } from "react";

const position: [number, number] = [0.4393, 33.2028]; // Jinja coordinates

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => typeof window !== "undefined",
    () => false
  );
}

export default function MapInner() {
  const isClient = useIsClient();
  const [icon, setIcon] = useState<DivIcon | null>(null);

  useEffect(() => {
    if (!isClient) return;
    import("leaflet").then((L) => {
      const divIcon = L.divIcon({
        className: "",
        html: `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24"><defs><style>.marker-fill{fill:var(--color-accent)}</style></defs><path class="marker-fill" d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" stroke="white" stroke-width="2"/><circle cx="12" cy="10" r="3" fill="white"/></svg>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -36],
      });
      setIcon(divIcon);
    });
  }, [isClient]);

  if (!isClient)
    return (
      <div className="h-[300px] w-full rounded-xl bg-muted-surface animate-pulse" />
    );

  return (
    <div className="leaflet-container-fix">
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={false}
        style={{ height: "100%", minHeight: "300px", width: "100%" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {icon && (
          <Marker position={position} icon={icon}>
            <Popup>
              <strong>Tonka Construction</strong>
              <br />
              Spire Road, Plot 53, Jinja
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  );
}

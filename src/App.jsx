import {
  MapContainer,
  TileLayer,
  GeoJSON,
  LayersControl,
  useMap
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import { useEffect, useState } from "react";

const { BaseLayer } = LayersControl;

function ZoomToOutline({ data }) {
  const map = useMap();

  useEffect(() => {
    if (!data) return;

    const layer = window.L.geoJSON(data);

    map.fitBounds(layer.getBounds(), {
      padding: [20, 20]
    });
  }, [data, map]);

  return null;
}

export default function App() {
  const [outlineData, setOutlineData] = useState(null);

  useEffect(() => {
    fetch("/Outline.geojson")
      .then((res) => res.json())
      .then((data) => {
        setOutlineData(data);
      });
  }, []);

  return (
    <div
      style={{
        width: "100%",
        height: "100vh"
      }}
    >
      <MapContainer
        center={[0, 0]}
        zoom={2}
        minZoom={12}
        maxZoom={20}
        style={{
          width: "100%",
          height: "100%"
        }}
      >
        {/* MAP TOGGLE */}
        <LayersControl position="topright">

          {/* LOCAL SATELLITE */}
          <BaseLayer checked name="Satellite">
  <TileLayer
    url="/tiles/projectserey/{z}/{x}/{y}.png"
    maxZoom={20}
    attribution="Local Tiles"
  />
</BaseLayer>

          {/* OPEN STREET MAP */}
          <BaseLayer name="OpenStreetMap">
            <TileLayer
              attribution="© OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              maxZoom={20}
            />
          </BaseLayer>

        </LayersControl>

        {/* AREA OUTLINE */}
        {outlineData && (
          <>
            <GeoJSON
  data={outlineData}
  style={() => ({
    color: "red",
    weight: 4,
    fillColor: "transparent",
    fillOpacity: 0
  })}
/>

            <ZoomToOutline data={outlineData} />
          </>
        )}
      </MapContainer>
    </div>
  );
}
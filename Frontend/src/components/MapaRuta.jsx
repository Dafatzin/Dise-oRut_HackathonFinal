import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Configuración de los marcadores de Leaflet
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow
});


const CENTRO_INICIAL = [25.6866, -100.3161];

// Colores para distinguir vehículos
const COLORES = [
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#9333ea",
  "#ea580c",
  "#0891b2"
];

export default function MapaRuta({ vehiculos = [], destino = {} }) {

  // Coordenadas del destino
  const destinoLat = Number(destino.destinoLat);
  const destinoLng = Number(destino.destinoLng);

  const destinoValido =
    Number.isFinite(destinoLat) &&
    Number.isFinite(destinoLng);

  return (
    <section className="mapa-ruta">

      <h3>Mapa de recorridos</h3>

      <p>
        Visualización de los puntos de abordaje y las rutas
        asignadas a cada vehículo.
      </p>

      <MapContainer
        center={destinoValido
          ? [destinoLat, destinoLng]
          : CENTRO_INICIAL}
        zoom={12}
        scrollWheelZoom={true}
        style={{
          height: "450px",
          width: "100%",
          borderRadius: "10px"
        }}
      >

        {/* Mapa base */}

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Marcador del destino */}

        {destinoValido && (
          <Marker position={[destinoLat, destinoLng]}>
            <Popup>
              <strong>Destino de la planta</strong>
              <br />
              {destino.destino}
            </Popup>
          </Marker>
        )}

        {/* Rutas y paradas de vehículos */}

        {vehiculos.map((vehiculo, index) => {

          const color = COLORES[index % COLORES.length];

          const rutaValida = Array.isArray(vehiculo.ruta)
            ? vehiculo.ruta.filter(
                (coordenada) =>
                  Array.isArray(coordenada) &&
                  coordenada.length >= 2 &&
                  Number.isFinite(Number(coordenada[0])) &&
                  Number.isFinite(Number(coordenada[1]))
              )
            : [];

          return (
            <div key={vehiculo.vehiculoId ?? index}>

              

              {rutaValida.length > 1 && (
                <Polyline
                  positions={rutaValida}
                  pathOptions={{
                    color,
                    weight: 5,
                    opacity: 0.8
                  }}
                />
              )}

            

              {vehiculo.paradas?.map((parada, i) => {

                const lat = Number(parada.lat);
                const lng = Number(parada.lng);

                if (
                  parada.lat == null ||
                  parada.lng == null ||
                  !Number.isFinite(lat) ||
                  !Number.isFinite(lng)
                ) {
                  return null;
                }

                return (
                  <Marker
                    key={`${vehiculo.vehiculoId ?? index}-${i}`}
                    position={[lat, lng]}
                  >
                    <Popup>

                      <strong>
                        Parada {parada.orden ?? i + 1}
                      </strong>

                      <br />

                      {parada.direccion}

                      <br />

                      Pasajeros: {parada.pasajeros}

                      <br />

                      Llegada: {parada.horaLlegada}

                      <br />

                      Vehículo: {vehiculo.nombre}

                    </Popup>
                  </Marker>
                );
              })}

            </div>
          );
        })}

      </MapContainer>

    

      <div className="mapa-ruta__leyenda">

        {vehiculos.map((vehiculo, index) => (

          <div
            key={vehiculo.vehiculoId ?? index}
            className="mapa-ruta__leyenda-item"
          >

            <span
              style={{
                backgroundColor: COLORES[index % COLORES.length]
              }}
            />

            {vehiculo.nombre}

          </div>

        ))}

      </div>

    </section>
  );
}
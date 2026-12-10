import {useState } from "react";
import{ MapContainer, TileLayer, Marker, Popup, useMapEvents} from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Uso Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
   iconUrl: markerIcon, 
   iconRetinaUrl:markerIcon2x,
   shadowUrl: markerShadow, 
});

// Lo que se ve primero
const Centro_Inicial=[25.6866, -100.3161];
function CapturaClick({onClick}){
    useMapEvents({
        click: (e) => onClick(e.latlng),
    });
    return null;
}
export default function PuntosAbordaje({puntos, onChange}){
const [nuevoPunto, setNuevoPunto] = useState({ direccion: "", personas:"", lat:null, lng:null});
const totalPersonas= puntos.reduce((suma, p) => suma + Number(p.personas || 0), 0);

const hayUbicacion= nuevoPunto.lat !== null && nuevoPunto.lng !== null;
const personas= Number(nuevoPunto.personas);
const puedeAgregar = nuevoPunto.direccion.trim() !== "" && Number.isInteger(personas) && personas > 0 && hayUbicacion;

const marcarUbicacion = (latlng) => { 
    setNuevoPunto({...nuevoPunto, lat: latlng.lat, lng: latlng.lng});
};

const agregarPunto = (e) => {
    e.preventDefault();
    if (!puedeAgregar) return;

    onChange([
      ...puntos,
      {
        id: Date.now(),
        direccion: nuevoPunto.direccion.trim(),
        personas,
        lat: nuevoPunto.lat,
        lng: nuevoPunto.lng,
      },
    ]);
    setNuevoPunto({ direccion: "", personas: "", lat: null, lng: null });
  };

  const quitarPunto = (id) => {
    onChange(puntos.filter((p) => p.id !== id));
  };

return(
    <section className="puntos">
  <h2>Puntos de Abordaje</h2>
  <p>Da clic en el mapa para marcar dónde sube al gente</p>
  <MapContainer center={Centro_Inicial} zoom={12} className="puntosmapa" style={{height: "400px", width:"100%"}}>
 <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <CapturaClick onClick={marcarUbicacion} />

        
        {puntos.map((p) => (
          <Marker key={p.id} position={[p.lat, p.lng]}>
            <Popup>
              {p.direccion}: {p.personas} personas
            </Popup>
          </Marker>
        ))}

        
        {hayUbicacion && (
          <Marker position={[nuevoPunto.lat, nuevoPunto.lng]}>
            <Popup>Nuevo punto</Popup>
          </Marker>
        )}
      </MapContainer>

      <form className="puntos__form" onSubmit={agregarPunto}>
        <label>
          Nombre o dirección del punto
          <input
            type="text"
            value={nuevoPunto.direccion}
            onChange={(e) => setNuevoPunto({ ...nuevoPunto, direccion: e.target.value })}
          />
        </label>

        <label>
          Personas que suben
          <input
            type="number"
            min="1"
            step="1"
            value={nuevoPunto.personas}
            onChange={(e) => setNuevoPunto({ ...nuevoPunto, personas: e.target.value })}
          />
        </label>

        <p>
          {hayUbicacion
            ? `Ubicación marcada: ${nuevoPunto.lat.toFixed(5)}, ${nuevoPunto.lng.toFixed(5)}`
            : "Aún no has marcado la ubicación en el mapa."}
        </p>

        <button type="submit" disabled={!puedeAgregar}>
          Agregar punto
        </button>
      </form>

      <h3>Puntos agregados</h3>
      {puntos.length === 0 ? (
        <p className="vacio">Todavía no hay puntos de abordaje.</p>
      ) : (
        <>
          <ul className="puntos__lista">
            {puntos.map((p) => (
              <li key={p.id}>
                <strong>{p.direccion}</strong>: {p.personas} personas
                <button type="button" onClick={() => quitarPunto(p.id)}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
          <p>
            Total: <strong>{totalPersonas}</strong> personas en {puntos.length}{" "}
            {puntos.length === 1 ? "punto" : "puntos"}
          </p>
        </>
      )}
    </section>
  );
}
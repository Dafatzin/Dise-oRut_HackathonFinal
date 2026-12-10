import {useEffect, useState} from "react";

const aMinutos = (hhmm) => {
 const [h, m] = hhmm.split(":").map(Number);
 return h * 60 + m;
};

const minutoActual = () => new Date().getHours() * 60 + new Date().getMinutes();

function useMinutoActual() {
 const [ahora, setAhora] = useState (minutoActual);
 useEffect(() => {
 const id = setInterval(() => setAhora(minutoActual()), 30000);
 return () => clearInterval(id);
 }, []);
 return ahora;
}

function calcularProgreso({horaSalida, horaLlegada, progresoManual}, ahora){
 if(progresoManual != null){
    return {
    progreso: progresoManual,
    estado: progresoManual >= 100 ? "llegó" : progresoManual <= 0 ? "pendiente" : "en ruta",
    };
 }

const salida = aMinutos(horaSalida);
let llegada = aMinutos(horaLlegada);
let actual = ahora;

if(llegada < salida){
 llegada += 1440; 
 if (actual < salida) actual += 1440;
}

const total = llegada - salida;
if (total <= 0) return { progreso: 0, estado: "pendiente"};

const progreso = Math.min(100, Math.max(0, Math.round(((actual - salida) / total)))
);
const estado = progreso >= 100 ? "llegó" : progreso <= 0 ? "pendiente" : "en ruta";
return { progreso, estado};
}

/*-----Graficar linea ----------*/

function RutaDibujo({ paradas, progreso }) {
  const ultimo = Math.max(paradas.length - 1, 1);

  return (
    <div
      className="ruta"
      role="progressbar"
      aria-valuenow={progreso}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Avance del recorrido"
    >
      <div className="ruta__linea">
        <div className="ruta__avance" style={{ width: `${progreso}%` }} />
      </div>

      {paradas.map((nombre, i) => {
        const pos = (i / ultimo) * 100;
        return (
          <div key={`${nombre}-${i}`} className="ruta__parada" style={{ left: `${pos}%` }}>
            <span className={`ruta__punto ${pos <= progreso ? "ruta__punto--pasada" : ""}`} />
            <span className="ruta__nombre">{nombre}</span>
          </div>
        );
      })}

      <span className="ruta__vehiculo" style={{ left: `${progreso}%` }} aria-hidden="true" />
    </div>
  );
}

function TarjetaRutaActiva({ vehiculo, asignacion, ahora }) {
  const { progreso, estado } = calcularProgreso(asignacion, ahora);

  const textoEstado =
    estado === "pendiente"
      ? `Sale a las ${asignacion.horaSalida} hrs`
      : estado === "llegó"
      ? "Llegó a la planta"
      : `${progreso}% del recorrido`;

  return (
    <article className="vehiculo-ruta">
      <p className="vehiculo-ruta__titulo">
        <strong>{vehiculo.nombre}.</strong> Ruta: {asignacion.nombreRuta}. Hora llegada:{" "}
        {asignacion.horaLlegada} hrs.
      </p>
      <RutaDibujo paradas={asignacion.paradas} progreso={progreso} />
      <p className={`vehiculo-ruta__estado vehiculo-ruta__estado--${estado.replace(" ", "-")}`}>
        {textoEstado}
      </p>
    </article>
  );
}

/* ---------- Dashboard ---------- */

export default function Dashboard({ operacion, puntos, vehiculos, resultado, onNavegar }) {
  const ahora = useMinutoActual();

  const totalPersonas = puntos.reduce((suma, p) => suma + Number(p.personas || 0), 0);
  const seleccionados = vehiculos.filter((v) => v.seleccionado);
  const capacidadTotal = seleccionados.reduce((suma, v) => suma + Number(v.capacidad || 0), 0);
  const faltan = totalPersonas - capacidadTotal;

  const asignaciones = resultado?.asignaciones ?? [];
  const advertencias = resultado?.advertencias ?? [];
  const estadoPropuesta = !resultado
    ? "Sin calcular"
    : advertencias.length > 0
    ? `Con ${advertencias.length} advertencia${advertencias.length > 1 ? "s" : ""}`
    : "Calculada";

  const hayOperacion = operacion.destino || operacion.fecha;

  return (
    <section className="dashboard">
      <header className="dashboard__cabecera">
        <h2>Dashboard</h2>
        {hayOperacion ? (
          <p>
            Destino: <strong>{operacion.destino || "sin definir"}</strong> · Llegar antes de las{" "}
            <strong>{operacion.horaLimite || "--:--"}</strong> · {operacion.fecha || "sin fecha"}
            {operacion.turno ? ` · Turno ${operacion.turno.toLowerCase()}` : ""}
          </p>
        ) : (
          <p>
            Aún no hay una operación registrada.{" "}
            <button className="enlace" onClick={() => onNavegar("operacion")}>Registrar operación</button>
          </p>
        )}
      </header>

      <dl className="resumen">
        <div>
          <dt>Puntos de abordaje</dt>
          <dd>{puntos.length}</dd>
        </div>
        <div>
          <dt>Personas a transportar</dt>
          <dd>{totalPersonas}</dd>
        </div>
        <div>
          <dt>Capacidad de vehículos</dt>
          <dd>
            {capacidadTotal}
            <small>{seleccionados.length} seleccionado{seleccionados.length !== 1 ? "s" : ""}</small>
          </dd>
        </div>
        <div>
          <dt>Propuesta</dt>
          <dd className="resumen__texto">{estadoPropuesta}</dd>
        </div>
      </dl>

      {faltan > 0 && totalPersonas > 0 && (
        <p className="aviso" role="alert">
          Faltan {faltan} lugares: la capacidad no alcanza para todas las personas.{" "}
          <button className="enlace" onClick={() => onNavegar("vehiculos")}>Elegir más vehículos</button>
        </p>
      )}

      <div className="acciones">
        <button className="boton" onClick={() => onNavegar("puntos")}>Agregar punto</button>
        <button className="boton" onClick={() => onNavegar("vehiculos")}>Agregar vehículo</button>
        <button className="boton boton--principal" onClick={() => onNavegar("propuesta")}>
          Calcular propuesta
        </button>
      </div>

      <h3>Vehículos en ruta</h3>
      {asignaciones.length === 0 ? (
        <p className="vacio">
          Todavía no hay vehículos asignados. Calcula una propuesta para ver aquí cada ruta.
        </p>
      ) : (
        asignaciones.map((a) => {
          const vehiculo = vehiculos.find((v) => v.id === a.vehiculoId);
          if (!vehiculo) return null;
          return <TarjetaRutaActiva key={a.vehiculoId} vehiculo={vehiculo} asignacion={a} ahora={ahora} />;
        })
      )}
    </section>
  );
}



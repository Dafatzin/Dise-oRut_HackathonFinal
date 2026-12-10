import { useState } from "react";
import MapaRuta from "../components/MapaRuta";

const API_URL = ""

export default function Propuesta({
 operacion, puntos, vehiculos, resultado, onResultado, onNavegar}) {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const totalPersonas = puntos.reduce(
    (total, punto) => total + Number(punto.personas || 0), 0
  );

  const capacidadTotal = vehiculos.reduce( (total, vehiculo) => total + Number(vehiculo.capacidad || 0),
);

const validaciones = [
 {
    nombre:"Destino",
    correcto: Boolean(operacion.destino?.trim()),
     mensaje: "Registra el destino de la planta."
    },
    {
      nombre: "Fecha del servicio",
      correcto: Boolean(operacion.fecha),
      mensaje: "Selecciona la fecha del servicio."
    },
    {
      nombre: "Hora límite",
      correcto: Boolean(operacion.horaLimite),
      mensaje: "Registra la hora límite de llegada."
    },
    {
      nombre: "Puntos de abordaje",
      correcto:
        puntos.length > 0 &&
        puntos.every(
          (p) =>
            p.direccion?.trim() &&
            Number(p.personas) > 0 &&
            Number.isFinite(Number(p.lat)) &&
            Number.isFinite(Number(p.lng)) &&
            p.lat !== null &&
            p.lng !== null
        ),
      mensaje: "Agrega puntos de abordaje con ubicaciones y pasajeros válidos."
    },
    {
      nombre: "Vehículos seleccionados",
      correcto: vehiculos.length > 0,
      mensaje: "Registra o selecciona al menos un vehículo."
    },
    {
      nombre: "Capacidad suficiente",
      correcto:
        vehiculos.length > 0 &&
        capacidadTotal >= totalPersonas,
      mensaje: "La capacidad de los vehículos es insuficiente."
    }
  ];

  const todoCorrecto = validaciones.every((v) => v.correcto);

  // CALCULAR PROPUESTA
  const calcularPropuesta = async () => {
    if (!todoCorrecto) return;

    setCargando(true);
    setError("");
    onResultado(null);

    const datos = {
      operacion,
      puntos,
      vehiculos
    };

    try {
      const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      });

      const data = await respuesta.json();

      if (!respuesta.ok || data.exito === false) {
        throw new Error(
          data.mensaje || data.error || "No fue posible calcular la propuesta."
        );
      }

      onResultado(data);

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "No se pudo conectar con el servidor. Verifica que el Backend esté funcionando."
          : err.message
      );
    } finally {
      setCargando(false);
    }
  };

  // PORCENTAJE DE OCUPACIÓN
  const obtenerOcupacion = (vehiculo) => {
    if (!vehiculo.capacidad) return 0;

    return Math.min(
      100,
      Math.round(
        (vehiculo.pasajeros / vehiculo.capacidad) * 100
      )
    );
  };

  return (
    <section className="propuesta">

      <h2>Propuesta de Transporte</h2>

      <p>
        Verifica la información registrada y genera una propuesta
        de asignación de vehículos y rutas.
      </p>

      

      <div className="propuesta__resumen">

        <div>
          <strong>{puntos.length}</strong>
          <span>Puntos de abordaje</span>
        </div>

        <div>
          <strong>{totalPersonas}</strong>
          <span>Pasajeros</span>
        </div>

        <div>
          <strong>{vehiculos.length}</strong>
          <span>Vehículos seleccionados</span>
        </div>

        <div>
          <strong>{capacidadTotal}</strong>
          <span>Capacidad disponible</span>
        </div>

      </div>

      

      <div className="propuesta__validacion">

        <h3>Validación de información</h3>

        {validaciones.map((validacion, index) => (

          <div
            key={index}
            className="propuesta__validacion-item"
          >

            <span>
              {validacion.correcto ? "✓" : "✕"}
            </span>

            <div>
              <strong>{validacion.nombre}</strong>

              {!validacion.correcto && (
                <p>{validacion.mensaje}</p>
              )}
            </div>

          </div>

        ))}

        <p>
          {todoCorrecto
            ? "Toda la información está lista para calcular."
            : "Corrige los datos pendientes antes de continuar."}
        </p>

      </div>

      

      <button
        type="button"
        onClick={calcularPropuesta}
        disabled={!todoCorrecto || cargando}
      >
        {cargando
          ? "Calculando propuesta..."
          : "Calcular propuesta"}
      </button>

      {error && (
        <div className="propuesta__error">
          <strong>Error:</strong> {error}
        </div>
      )}

      

      {resultado && (

        <div className="propuesta__resultados">

          <h3>Resultados de la propuesta</h3>

        

          <div className="propuesta__resumen">

            <div>
              <strong>
                {resultado.resumen?.totalPasajeros ?? totalPersonas}
              </strong>
              <span>Pasajeros</span>
            </div>

            <div>
              <strong>
                {resultado.resumen?.totalVehiculos ??
                  resultado.vehiculosAsignados?.length ?? 0}
              </strong>
              <span>Vehículos asignados</span>
            </div>

            <div>
              <strong>
                {resultado.resumen?.tiempoTotal ?? "--"}
              </strong>
              <span>Tiempo total (min)</span>
            </div>

            <div>
              <strong>
                {resultado.resumen?.horaLlegada ?? "--"}
              </strong>
              <span>Hora de llegada</span>
            </div>

          </div>

        

          <h3>Vehículos y recorridos</h3>

          {resultado.vehiculosAsignados?.map((vehiculo, index) => (

            <article
              key={vehiculo.vehiculoId ?? index}
              className="propuesta__vehiculo"
            >

              <h4>{vehiculo.nombre}</h4>

              <p>
                Pasajeros: {vehiculo.pasajeros} / {vehiculo.capacidad}
              </p>

              <p>
                Ocupación: {obtenerOcupacion(vehiculo)}%
              </p>

              <div className="propuesta__barra">
                <div
                  style={{
                    width: `${obtenerOcupacion(vehiculo)}%`
                  }}
                />
              </div>

              <h4>Orden de paradas</h4>

              <ol>
                {vehiculo.paradas?.map((parada, i) => (

                  <li key={i}>

                    <strong>{parada.orden}. {parada.direccion}</strong>

                    <p>
                      Llegada: {parada.horaLlegada}
                    </p>

                    <p>
                      Pasajeros: {parada.pasajeros}
                    </p>

                  </li>

                ))}
              </ol>

            </article>

          ))}

        

          {resultado.advertencias?.length > 0 && (

            <div className="propuesta__advertencias">

              <h3>Advertencias</h3>

              <ul>
                {resultado.advertencias.map((advertencia, index) => (
                  <li key={index}>{advertencia}</li>
                ))}
              </ul>

            </div>

          )}

          

          <h3>Mapa de recorridos</h3>

          <MapaRuta
            vehiculos={resultado.vehiculosAsignados || []}
            destino={operacion}
          />

        </div>

      )}

      {/* NAVEGACIÓN */}

      <div className="propuesta__navegacion">

        <button
          type="button"
          onClick={() => onNavegar("vehiculos")}
        >
          Volver a vehículos
        </button>

      </div>

    </section>
  );
 }

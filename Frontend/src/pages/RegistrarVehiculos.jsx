import { useState } from "react";

const CATEGORIAS = [{id:"pasajeros",label:"Transporte de Pasajeros", imagen: "/images/vehiculos/Turistico.png"}, {id:"mercancias",label:"Transporte de Mercancías", imagen: "/images/vehiculos/Descarga.png"}, {id:"mixto",label:"Transporte Mixto", imagen: "/images/vehiculos/Van.png"}];

export default function RegistrarVehiculos({vehiculos, onChange}){
const [categoriaActiva, setCategoriaActiva]= useState(null);
const vehiculosDeCategoria = vehiculos.filter((v) => v.categoria === categoriaActiva);

const grupos = vehiculosDeCategoria.reduce((acc, v) => {
    if (!acc[v.tipo]) acc[v.tipo] = [];
    acc[v.tipo].push(v);
    return acc;
}, {});

const alternarSeleccion = (id) => {
    onChange(vehiculos.map((v) => (v.id === id ? {...v, seleccionado: !v.seleccionado}: v)));
}
return (
   <section className="vehiculos">
    <h2>Vehículos</h2>
    <div className="vehiculoscate">
    {CATEGORIAS.map((cat) => (
      <button key={cat.id} className={`vehiculos__categoria ${categoriaActiva === cat.id ? "vehiculos__categoria--activa" : ""}`} aria-pressed={categoriaActiva === cat.id} onClick={() => setCategoriaActiva(cat.id)}>
       <img src={cat.imagen} alt="" />
       <span>{cat.label} </span>
      </button>
    ))}
    </div>
    {categoriaActiva && (
    <div className="vehiculista">
    {vehiculosDeCategoria.length ===0 ?(
      <p className="vacio">No hay vehículos en esta categoría</p> 
    ):( 
     Object.entries(grupos).map(([tipo, lista]) => (
     <div key={tipo} className="vehicgrupo">
      <h3>{tipo}</h3>
      
      {lista.map((v) => {
        const ocupado = Boolean(v.ocupado);
        return (
        <label key={v.id} className={`vehiculo ${v.seleccionado ? "vehiculo--elegido" : ""} ${ocupado ? "vehiculo--ocupado" : ""}`}>    
        <input type="checkbox" checked={Boolean(v.seleccionado)} disabled={ocupado} onChange={() => alternarSeleccion(v.id)} />
        <div className="vehinfo">
         <strong>
        {v.nombre} <span className="Datos">{v.placa}</span>
        {ocupado && <span className="Datos">Ocupado</span>}
        </strong>
        <dl className="vehicdatos">
            <div><dt>Capacidad</dt><dd>{v.capacidad} personas</dd></div>
            <div><dt>Velocidad</dt><dd>{v.velocidad} km/h</dd></div>
            <div><dt>Combustible</dt><dd>{v.combustible}</dd></div>
            <div><dt>Motor</dt><dd>{v.motor}</dd></div>
            <div><dt>Transmisión</dt><dd>{v.transmision}</dd></div>
            <div><dt>Potencia</dt><dd>{v.potencia}</dd></div>
            </dl>   
        </div>
        </label>
        );
      })}
    </div>
     ))
    )}
    </div>
    )}
    </section>  
);
}
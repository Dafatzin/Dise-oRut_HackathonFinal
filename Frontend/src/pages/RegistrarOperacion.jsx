const TURNOS = ["Matutino", "Vespertino", "Nocturno"];

export default function RegistrarOperacion( {datos ,onChange}){

 const cambiarCampo = (campo) => (e) => {
    onChange({...datos, [campo]: e.target.value});
 };   
    return(
    <section className="operacion">
    <h2>Datos de la Operación</h2>
    <label className="campopera">
     Destino de la planta
     <input type="text" value={datos.destino} onChange={cambiarCampo("destino")} />
    </label> 

    <label className="campopera">
     Hora límite de llegada
     <input type="time" value={datos.horaLimite} onChange={cambiarCampo("horaLimite")} />   
    </label>

    <label className="campopera">
      Fecha del servicio
    <input type="date" value={datos.fecha} onChange={cambiarCampo("fecha")} />  
    </label>
    <label className="campopera">
     Turno
     <select value = {datos.turno} onChange={cambiarCampo("turno")}>
     <option value="">Selecciona un turno</option>
     {TURNOS.map((turno) => (
     <option key={turno} value={turno}>
      {turno}  
     </option>   
     ))}
    </select>   
    </label>
    </section>
    );
}
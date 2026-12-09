import { useState } from 'react'
import RegistrarOperacion from "./pages/RegistrarOperacion";
import PuntosAbordaje from "./pages/PuntosAbordaje";
import RegistrarVehiculos from "./pages/RegistrarVehiculos";
import Propuesta from "./pages/Propuesta";
import Dashboard from "./pages/Dashboard";
import './App.css';



const Menu = [
  {id: "dashboard", label: "Dashboard"},
  {id: "operacion", label: "Registrar Operación"},
  {id: "puntos", label: "Puntos de Abordaje"},
  {id: "vehiculos", label: "Vehículos"},
  {id: "propuesta", label: "Propuesta"},
];

export default function App() {
  const [seccion, setSeccion] = useState("dashboard");
const [operacion, setOperacion] = useState({ destino: "", horaLimite: "", fecha: "", turno: ""});
const [puntos, setPuntos] = useState([]);
const [vehiculos, setVehiculos] = useState([]);
const [resultado, setResultado] = useState(null);

  return (
    <div className="app">
      <aside className="menu">
        <h1 className="menumarca ">Rutas Traxion</h1>
        <nav aria-label="Secciones">
          {Menu.map((item) => (
          <button key={item.id} className={`menu__item ${seccion === item.id ? "menu__item--activo" : ""}`}
          aria-current={seccion === item.id ? "page" : undefined} onClick={() => setSeccion(item.id)}
          >
            {item.label}
            </button>
          ))}
        </nav>
        </aside>
      <main className="contenido">
        {seccion === "dashboard" && (
          <Dashboard
        operacion={operacion}
        puntos={puntos}
        vehiculos={vehiculos}
        resultado={resultado}
        onNavegar={setSeccion}
      />
        )}
        {seccion === "operacion" && <RegistrarOperacion datos={operacion} onChange={setOperacion} />}
        {seccion === "puntos" && <PuntosAbordaje puntos={puntos} onChange={setPuntos} />}
        {seccion === "vehiculos" && ( 
        <RegistrarVehiculos vehiculos={vehiculos} resultado={resultado} onChange={setVehiculos} />
        )}
        {seccion === "propuesta" && (<Propuesta operacion={operacion} puntos={puntos} vehiculos={vehiculos} resultado={resultado} onResultado={setResultado} onNavegar={setSeccion} />
        )}
      </main>
    </div>
  );
}


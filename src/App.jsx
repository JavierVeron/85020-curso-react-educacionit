import { useState } from "react"
import Academia from "./Clase1/Academia"
import Curso from "./Clase1/Curso"
import CursoReactJS from "./Clase2/CursoReactJS"
import Efectos from "./Clase2/Efectos"
import Estados from "./Clase2/Estados"
import Eventos from "./Clase2/Eventos"
import Props from "./Clase2/Props"
import Rendering from "./Clase2/Rendering"

function App() {
  const [visible, setVisible] = useState(true);

  const toggleComponente = () => {
    setVisible(visible ? false : true);
  }

  return (
    <>
      {/* <Props academia={"Educación IT"} curso={"React JS"} precio={200000} nivel={"intermedio"}>
        <p>Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.</p>
        <h3>Certifica tus conocimientos</h3>
        <p>El certificado tiene el respaldo de más de 9.000 empresas que confían en nosotros para reclutar talentos. </p>
        <CursoReactJS />
      </Props> */}
      {/* <Estados nombre={"Juan"} /> */}
      {/* <Eventos /> */}
      {visible ? <Efectos nombre={"Alejo"} /> : ""}
      <div className="container">
        <div className="row">
          <div className="col">
            <p><button className="btn btn-primary" onClick={toggleComponente}>{visible ? "Quitar" : "Mostrar"} Componente</button></p>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
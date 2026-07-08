import Academia from "./Clase1/Academia"
import Curso from "./Clase1/Curso"

function App() {
  return (
    <div className="container">
      <div className="row">
        <Academia />
        <div className="col-md-3">
          <Curso />
        </div>
        <div className="col-md-6">
          <Curso />
        </div>
        <div className="col-md-3">
          <Curso />
        </div>
      </div>
    </div>
  )
}

export default App
import { useState } from "react"

const Eventos = () => {
    const [contador1, setContador1] = useState(0);
    const [contador2, setContador2] = useState(0);
    const [texto, setTexto] = useState("");
    const [pais, setPais] = useState("");

    const incrementarContador1 = () => {
        setContador1(contador1 + 1);
    }

    const incrementarContador2 = () => {
        setContador2(contador2 + 1);
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Eventos</h1>
                    <p>Contador #1: <b>{contador1}</b></p>
                    <p><button className="btn btn-primary" onClick={incrementarContador1}>Incrementar #1</button></p>
                    <p>Contador #2: <b>{contador2}</b></p>
                    <p><button className="btn btn-primary" onClick={incrementarContador2}>Incrementar #2</button></p>
                    <p><input type="text" className="form-control" value={texto} onInput={(e) => {setTexto(e.target.value)}} /></p>
                    <p>{texto}</p>
                    <p><select className="form-control" onChange={(e) => {setPais(e.target.value)}}>
                        <option value="">Seleccione un País</option>
                        <option value="Argentina">Argentina</option>
                        <option value="Chile">Chile</option>
                        <option value="Uruguay">Uruguay</option>
                    </select></p>
                    {pais ? <p>País seleccionado: <b>{pais}</b></p> : ""}
                    {/* {pais && <p>País seleccionado: <b>{pais}</b></p>} */}
                </div>
            </div>
        </div>
    )
}

export default Eventos
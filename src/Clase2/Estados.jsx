import { useState } from "react";

const Estados = ({nombre}) => {
    let contador = 0; // esto es una variable
    const [contador2, setContador2] = useState(0); // esto es un estado o state
    const [texto, setTexto] = useState("hola");

    const incrementarContador = () => {
        contador++;
        console.log(contador);
        setContador2(contador2 + 1);
    }

    //contador = 10;

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Estados</h1>
                    <p>Contador #1: <b>{contador}</b></p>
                    <p>Contador #2: <b>{contador2}</b></p>
                    <p><button className="btn btn-primary" onClick={incrementarContador}>Incrementar</button></p>
                    <p>Hola, <b>{nombre}</b></p>
                    <p><input type="text" className="form-control" value={texto} onInput={(e) => {setTexto(e.target.value)}}  /></p>
                    <p>Cantidad de caracteres: {texto.length}</p>
                </div>
            </div>
        </div>
    )
}

export default Estados
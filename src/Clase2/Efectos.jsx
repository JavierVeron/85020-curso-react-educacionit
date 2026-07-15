import { useEffect, useState } from "react";

const Efectos = ({nombre}) => {
    const [contador1, setContador1] = useState(0);
    const [contador2, setContador2] = useState(0);

    const incrementarContador1 = () => {
        setContador1(contador1 + 1);
    }

    const incrementarContador2 = () => {
        setContador2(contador2 + 1);
    }

    console.log("1- Montaje del Componente!");

    // Opción #1 => con lista de dependencias vacía (solo se ejecuta 1 sola vez, en el montaje del componente) // Consumo de API
    useEffect(() => {
        console.log("2- Actualización del Componente!");

        return (() => {
            console.log("3- Desmontaje del Componente!");  
        })
    }, [])

    // Opción #2 => con lista de dependencias (solo se ejecuta cuando se produce un cambio en el estado o prop pasado como dependencia) // Actua como un Listener
    /* useEffect(() => {
        console.log("2- Actualización del Contador #1!");
    }, [contador1])

    useEffect(() => {
        console.log("2- Actualización del Contador #2!");
    }, [contador2])

    useEffect(() => {
        console.log("2- Se actualizaron los 2 Contadores!");
    }, [contador1, contador2]) */

    // Opción #3 => Sin lista de dependicas (esta atento a cualquier cambio de prop, estados, etc). Nunca hacer consumo de API con este tipo de useEffect
    useEffect(() => {
        console.log("2- Se actualizaron algunos de los Estados o Prop!");        
    })

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Efectos</h1>
                    <p>Contador #1: <b>{contador1}</b></p>
                    <p><button className="btn btn-primary" onClick={incrementarContador1}>Incrementar #1</button></p>
                    <p>Contador #2: <b>{contador2}</b></p>
                    <p><button className="btn btn-primary" onClick={incrementarContador2}>Incrementar #2</button></p>
                    <p>Hola, <b>{nombre}</b></p>
                </div>
            </div>
        </div>
    )
}

export default Efectos
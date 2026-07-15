/* import React from "react"

// Ejemplo #1 - Rendering - Siempre devolver un solo elemento html (podria ser un elemento padre que contenga varios elementos html)
const Rendering = () => {
    return (
        <React.Fragment>
            <h1>Educación IT</h1>
            <h3>Curso React JS</h3>
        </React.Fragment>
    )
} */

const CursoJavaScriptInterno = () => {
    return (
        <h3>Curso de JavaScript</h3>
    )
}

const CursoReactJSInterno = () => {
    return (
        <h3>Curso de React JS</h3>
    )
}

import CursoJavaScript from "./CursoJavaScript";
import CursoReactJS from "./CursoReactJS";

const Rendering = () => {
    /* return (
        <>
            <h1>Educación IT</h1>
            <h3>Curso React JS</h3>
        </>
    ) */
    /* return (
        <p>Curso de React Js</p>
    ) */
    
    // Ejemplo #2 - JSX
    /* const academia = "Educación IT";
    let curso =  "React JS";
    let precio = 100000;

    return (
        <div className="alert alert-primary my-3" role="alert">
            <h1 className="fw-bold">{academia}</h1>
            <h3>Curso de {curso.toUpperCase()}</h3>
            <p><b>${precio * 2}</b> pesos</p>
        </div>
    ) */

    // Ejemplo #3 - Rendering condicional
    /* let nivel = "basico";

    return (
        <div className="alert alert-primary my-3" role="alert">
            <h1 className="fw-bold">Educación IT</h1>
            {nivel == "basico" ? <h3>Curso de JavaScript</h3> : <h3>Curso de React JS</h3>}
            <h3>Curso de {nivel == "basico" ? "JavaScript" : "React JS"}</h3>
            {nivel == "basico" ? <CursoJavaScript /> : <CursoReactJS />}
            {nivel == "basico" ? <CursoJavaScriptInterno /> : <CursoReactJSInterno />}
        </div>
    ) */

    // Ejemplo #4 - Renderización de Listas
    const productos = [
        {id:1, nombre:"Coca Cola", precio:5000},
        {id:2, nombre:"Coca Cola Zero", precio:4800},
        {id:3, nombre:"Sprite", precio:4900}
    ]

    return (
        <ul className="list-group my-3">
            {
                productos.map(item => (
                    <li key={item.id} className="list-group-item">{item.id} - {item.nombre} - ${item.precio}</li>
                ))
            }
        </ul>
    )
}


export default Rendering
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom"
import cursosJSON from "./cursos.json"

const Cursos = () => {
    const [cursos, setCursos] = useState(cursosJSON);
    const [searchParams, setSearchParams] = useSearchParams();
    const nivel = searchParams.get("nivel");
    
    useEffect(() => {
        setCursos(nivel ? cursosJSON.filter(item => item.nivel.toLowerCase() == nivel) : cursosJSON);
    }, [nivel])

    return (
        <div className="container my-5">
            <div className="row">
                {
                    cursos.map(item => (
                        <div key={item.id} className="col-md-4">
                            <Link to={"/curso/" + item.id} className="text-decoration-none">
                                <div className="card mb-4">
                                    <div className="card-body">
                                        <h5 className="card-title"><b>{item.nombre}</b></h5>
                                        <p className="card-text">{item.descripcion}</p>
                                        <hr />
                                        <p><span className="text-decoration-line-through">${item.precio}</span> ${item.precio_promocion}<br />Duración: {item.duracion}</p>
                                        <hr />
                                        <div className="d-flex justify-content-between">
                                            <span>Nivel: <b>{item.nivel}</b></span>
                                            <span><i className="bi bi-star-fill"></i> {item.rating}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Cursos
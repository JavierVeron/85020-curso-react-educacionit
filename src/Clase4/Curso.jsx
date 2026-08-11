import { useContext, useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import cursosJSON from "./cursos.json"
import Certifica from "./Certifica";
import { CartContext } from "../Clase6/context/CartContext";
import { useDispatch } from "react-redux";
import { AGREGAR_PRODUCTO_ACTION } from "../Clase9/redux/CartActions";

const Curso = () => {
    //const {agregarProducto} = useContext(CartContext);
    const [curso, setCurso] = useState({});
    const {id} = useParams();
    const dispatch = useDispatch();

    const agregarProducto = (id) => {        
        dispatch(AGREGAR_PRODUCTO_ACTION(id));
    }
    
    useEffect(() => {
        const result = cursosJSON.find(item => item.id == id);
        
        if (result) {
            setCurso(result);
        } else {
            <Navigate to={"/error"} />
        }
    }, [id])

    return (
        <>
            <div className="container-fluid colorFondoAzul py-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-9">
                            <p><button className="btn colorFondoVerde btn-sm px-3">Cursos online en vivo</button> <span className="colorVerde"><i className="bi bi-star-fill"></i> {curso.rating}</span></p>
                            <h1 className="text-white">{curso.nombre}</h1>
                            <p className="text-white">{curso.descripcion}</p>
                            <p><button className="btn colorAzul bg-white fw-bold px-3">Ver Fechas</button></p>
                        </div>
                        <div className="col-md-3">
                            <div className="card text-white colorFondoAzul border-white">
                                <div className="card-body">
                                    <p>Duración: <b>{curso.duracion}</b><br />Nivel: <b>{curso.nivel}</b></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Certifica />
            <p className="text-center mb-5">
                <button className="btn text-white colorFondoAzul fw-bold" onClick={() => {agregarProducto(id)}}>Agregar al Carrito</button>
            </p>
        </>
    )
}

export default Curso
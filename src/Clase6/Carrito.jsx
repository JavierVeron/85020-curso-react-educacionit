import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ELIMINAR_PRODUCTO_ACTION, VACIAR_CARRITO_ACTION } from "../Clase9/redux/CartActions";

const Carrito = () => {
    const carrito = useSelector(state => state.carrito);
    const totalProductos = useSelector(state => state.total);
    const sumaProductos = useSelector(state => state.suma);
    const dispatch = useDispatch();

    const eliminarProducto = (id) => {
        dispatch(ELIMINAR_PRODUCTO_ACTION(id));
    }

    const vaciarCarrito = () => {
        dispatch(VACIAR_CARRITO_ACTION);
    }

    if (totalProductos == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col">
                        <div className="alert alert-primary text-center" role="alert">
                        <h1 className="fw-bold">No se encontraron Productos en el Carrito!</h1>
                        <h3>Agregue al menos un Producto para acceder a esta Sección!</h3>
                        <p className="my-5"><Link to={"/"} className="btn colorFondoAzul text-white">Volver</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <table className="table">
                        <thead>
                            <tr>
                                <th colSpan={6} className="text-end"><button className="btn text-white colorFondoAzul fw-bold btn-sm" onClick={vaciarCarrito}>Vaciar</button></th>
                            </tr>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Nombre</th>
                                <th scope="col">Precio U.</th>
                                <th scope="col">Cantidad</th>
                                <th scope="col">Precio</th>
                                <th scope="col">&nbsp;</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td>#{item.id}</td>
                                        <td>{item.nombre}</td>
                                        <td>${item.precio}</td>
                                        <td>x{item.cantidad}</td>
                                        <td>${item.precio * item.cantidad}</td>
                                        <td className="text-end">
                                            <button className="btn text-white colorFondoAzul fw-bold btn-sm" onClick={() => {eliminarProducto(item.id)}}>Eliminar</button>
                                        </td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td colSpan={4}><b>Total a Pagar</b></td>
                                <td><b>${sumaProductos}</b></td>
                                <td>&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Carrito
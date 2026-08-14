import { AGREGAR_PRODUCTO } from "../Clase9/redux/CartTypes";

const ReduxMiddleware = store => next => action => {
    /* console.log(store);
    console.log(next);
    console.log(action); */

    if (action.type == AGREGAR_PRODUCTO) {
        const confirmacion = confirm("Estas seguro que deseas agregar el Producto #" + action.payload + "?");

        if (confirmacion) {
            next(action);
        }
    }
}

export default ReduxMiddleware
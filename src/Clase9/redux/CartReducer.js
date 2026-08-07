import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO, VACIAR_CARRITO } from "./CartTypes"
import cursosJSON from "../../Clase4/cursos.json"

const initialState = {
    carrito:[],
    total:0,
    suma:0
}

const CartReducer = (state = initialState, action) => {
    switch(action.payload) {
        case AGREGAR_PRODUCTO:
            let producto = state.carrito.find(item => item.id == action.payload);

            if (producto) {
                producto.cantidad++;
                return [...state];
            } else {
                producto = cursosJSON.find(item => item.id == action.payload);
                producto.cantidad = 1;
                return [...state, producto];
            }
        case ELIMINAR_PRODUCTO:
            const carritoActualizado = state.carrito.filter(item => item.id != action.payload);
            return [...carritoActualizado];
        case VACIAR_CARRITO:
            return {...initialState}
        default:
            return state;
    }
}

export default CartReducer
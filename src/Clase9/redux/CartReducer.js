import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO, VACIAR_CARRITO } from "./CartTypes"
import cursosJSON from "../../Clase4/cursos.json"

const initialState = {
    carrito:[],
    total:0,
    suma:0
}

const CartReducer = (state = initialState, action) => {
    let producto, carrito, total, suma;

    switch(action.type) {
        case AGREGAR_PRODUCTO:
            producto = state.carrito.find(item => item.id == action.payload);           

            if (producto) {
                producto.cantidad++;
                carrito = [...state.carrito];
            } else {                
                producto = cursosJSON.find(item => item.id == action.payload);
                producto.cantidad = 1;
                carrito = [...state.carrito, producto];
            }

            total = carrito.reduce((acum, item) => acum += item.cantidad, 0);
            suma = carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
            console.log("Se agregó el Producto #" + action.payload);

            return {...state, carrito, total, suma};
        case ELIMINAR_PRODUCTO:
            carrito = state.carrito.filter(item => item.id != action.payload);
            total = carrito.reduce((acum, item) => acum += item.cantidad, 0);
            suma = carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
            console.log("Se eliminó el Producto #" + action.payload);

            return {...state, carrito, total, suma};
        case VACIAR_CARRITO:
            console.log("Se vació el Carrito!");

            return {...initialState};
        default:
            return state;
    }
}

export default CartReducer
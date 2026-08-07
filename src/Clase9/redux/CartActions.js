import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO, VACIAR_CARRITO } from "./CartTypes";

export const AGREGAR_PRODUCTO_ACTION = (id) => ({type:AGREGAR_PRODUCTO, payload:id});
export const ELIMINAR_PRODUCTO_ACTION = (id) => ({type:ELIMINAR_PRODUCTO, payload:id});
export const VACIAR_CARRITO_ACTION = {type:VACIAR_CARRITO};
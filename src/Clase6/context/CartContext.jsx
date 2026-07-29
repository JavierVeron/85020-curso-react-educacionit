import cursosJSON from "../../Clase4/cursos.json"
import { createContext, useState } from "react";

export const CartContext = createContext();

const CartContextProvider = ({children}) => {
    const [carrito, setCarrito] = useState([]);

    const agregarProducto = (id) => {
        let producto = carrito.find(item => item.id == id);

        if (producto) {
            producto.cantidad++;
            setCarrito([...carrito]);
        } else {
            producto = cursosJSON.find(item => item.id == id);
            producto.cantidad = 1;
            setCarrito([...carrito, producto]);
        }
        
        console.log("Se agregó el Producto #" + id + " al Carrito!");
    }

    const eliminarProducto = (id) => {
        const carritoActualizado = carrito.filter(item => item.id != id);
        setCarrito([...carritoActualizado]);
        console.log("Se eliminó el Producto #" + id + " del Carrito!");
    }

    const vaciarCarrito = () => {
        setCarrito([]);
        console.log("Se vació el Carrito!");
    }

    const totalProductos = () => {
        return carrito.reduce((acum, item) => acum += item.cantidad, 0);
    }

    const sumaProductos = () => {
        return carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0);
    }

    return <CartContext.Provider value={{carrito, agregarProducto, eliminarProducto, vaciarCarrito, totalProductos, sumaProductos}}>
        {children}
    </CartContext.Provider>
}

export default CartContextProvider
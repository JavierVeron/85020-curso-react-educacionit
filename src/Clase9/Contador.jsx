import { useState } from "react"
import { createStore } from "redux"

// Paso 1 - Crear el Reducer
const counterReducer = (state = 0, action) => {
    switch(action.type) {
        case "INCREMENTAR":
            return state + 1;
        case "DECREMENTAR":;
            return state - 1
        default:
            return state;
    }
}

// Paso 2 - Crear el Store y pasar como parámetro el Reducer
const store = createStore(counterReducer);

const Contador = () => {
    const [counter, setCounter] = useState(store.getState());

    const incrementar = () => {
        store.dispatch({type:"INCREMENTAR"});
    }

    const decrementar = () => {
        store.dispatch({type:"DECREMENTAR"});
    }

    // Paso 3 - Suscribirse al Store
    store.subscribe(() => {
        console.log("Valor: " + store.getState());
        setCounter(store.getState());
    })

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Contador (Redux)</h1>
                    <div className="btn-group" role="group">
                        <button type="button" className="btn btn-primary" onClick={decrementar}>-</button>
                        <button type="button" className="btn btn-primary">{counter}</button>
                        <button type="button" className="btn btn-primary" onClick={incrementar}>+</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contador
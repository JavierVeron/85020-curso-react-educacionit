import { useState } from "react";
import { createStore } from "redux";

const arrayTareas = [
    {id:1, titulo:"Hacer el Desayuno", completadas:true, tipo:"no_aburridas"},
    {id:2, titulo:"Ir a Trabajar", completadas:true, tipo:"aburridas"},
    {id:3, titulo:"Almorzar", completadas:true, tipo:"no_aburridas"},
    {id:4, titulo:"Merendar", completadas:false, tipo:"no_aburridas"},
    {id:5, titulo:"Ir a Correr", completadas:false, tipo:"no_aburridas"},
    {id:6, titulo:"Hacer la Cena", completadas:false, tipo:"aburridas"},
    {id:7, titulo:"Mirar Netflix", completadas:false, tipo:"no_aburridas"}
]

const tareasReducer = (state = arrayTareas, action) => {
    let filterTasks;

    switch(action.type) {
        case "SHOW_ALL":
            return arrayTareas;
        case "SHOW_COMPLETE":
            filterTasks = state.filter(item => item.completadas);

            return [...filterTasks];
        case "SHOW_NO_COMPLETE":
            filterTasks = arrayTareas.filter(item => !item.completadas);

            return [...filterTasks];
        case "FILTER_TASKS":
            filterTasks = arrayTareas.filter(item => item.tipo == action.payload);

            return [...filterTasks];
        default:
            return state;
    }
}

const store = createStore(tareasReducer);

const Tareas = () => {
    const [tasks, setTasks] = useState(store.getState());

    store.subscribe(() => {
        setTasks(store.getState());
    })

    const showAll = () => {
        store.dispatch({type:"SHOW_ALL"});
    }

    const showComplete = () => {
        store.dispatch({type:"SHOW_COMPLETE"});
    }

    const showNoComplete = () => {
        store.dispatch({type:"SHOW_NO_COMPLETE"});
    }

    const filterTasks = () => {
        store.dispatch({type:"FILTER_TASKS", payload:"no_aburridas"})
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Tareas (Redux)</h1>
                    <div className="btn-group" role="group">
                        <button type="button" className="btn btn-primary" onClick={showAll}>Todas</button>
                        <button type="button" className="btn btn-primary" onClick={showComplete}>Completadas</button>
                        <button type="button" className="btn btn-primary" onClick={showNoComplete}>No Completadas</button>
                        <button type="button" className="btn btn-primary" onClick={filterTasks}>Divertidas</button>
                    </div>
                    <ul className="list-group mt-3">
                        {
                            tasks.map(item => (
                                <li key={item.id} className="list-group-item">{item.titulo}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Tareas
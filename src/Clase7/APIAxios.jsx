import { useEffect, useState } from "react"
import Loading from "./Loading";
import APIClient from "./APIClient";

const APIAxios = () => {
    const [posts, setPosts] = useState([]);
    const [titulo, setTitulo] = useState("");
    const [precio, setPrecio] = useState("");
    const [respuesta, setRespuesta] = useState("");
    const [error, setError] = useState(false);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        (async () => {
            const response = await APIClient.get("/products");       
            setPosts(response.data);
            setVisible(true);
        })();
    }, [])

    const agregarProducto = async () => {
        try {
            const producto = {titulo, precio};
            const respuesta = await APIClient.post("/products", producto);              
    
            if (respuesta.status == 201) {
                setRespuesta("El producto se agregó correctamente!");
            } else {
                setError(true);
                setRespuesta("Error! No se pudo agregar el Producto!");
            }
        } catch (error) {
            setError(true);
            setRespuesta("Error! No se pudo agregar el Producto!");
        }
    }

    return (
        <div className="container my-5">
            <div className="row">
                <h1 className="fw-bold">API Axios</h1>
                <div className="col-md-6">
                    {visible ? <ul className="list-group">
                        {
                            posts.map(item => (
                                <li key={item.id} className="list-group-item">{item.id} - {item.title} ${item.price}</li>
                            ))
                        }
                    </ul> : <Loading />}
                </div>
                <div className="col-md-6">
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Título</label>
                            <input type="text" className="form-control" value={titulo} onInput={(e) => {setTitulo(e.target.value)}} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Precio</label>
                            <input type="text" className="form-control" value={precio} onInput={(e) => {setPrecio(e.target.value)}} />
                        </div>
                        <button type="button" className="btn btn-primary" onClick={agregarProducto}>Enviar</button>
                    </form>
                    {respuesta && <div className={`my-5 p-2 text-white ${error ? "bg-danger" : "bg-success"}`}>{respuesta}</div>}
                </div>
            </div>
        </div>
    )
}

export default APIAxios
const Listas = () => {
    const productos = [
        {id:1, nombre:"Gaseosa Coca-Cola Sabor Original 2,25 Lt", precio:4845, imagen:"https://static.cotodigital3.com.ar/sitios/fotos/large/00014400/00014450.jpg"},
        {id:2, nombre:"Gaseosa Coca-Cola Zero 2,25 Lt", precio:4845, imagen:"https://static.cotodigital3.com.ar/sitios/fotos/large/00180400/00180416.jpg"},
        {id:3, nombre:"Gaseosa PEPSI 2 Lt", precio:2860, imagen:"https://static.cotodigital3.com.ar/sitios/fotos/large/00568100/00568189.jpg"},
        {id:4, nombre:"Gaseosa PEPSI Black 2 Lt", precio:2860, imagen:"https://static.cotodigital3.com.ar/sitios/fotos/large/00580600/00580664.jpg"}
    ]
    console.log(productos);

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Listas</h1>
                    <ul>
                        {
                            productos.map((item, id) => (
                                <li key={id}>{item.nombre} ={'>'} ${item.precio}</li>
                            ))
                        }
                    </ul>
                    <hr />
                    <ul className="list-group">
                        {
                            productos.map((item, id) => (
                                <li key={id} className="list-group-item">{item.nombre} ={'>'} ${item.precio}</li>
                            ))
                        }
                    </ul>
                    <hr />
                    <ul className="list-group list-group-flush">
                        {
                            productos.map((item, id) => (
                                <li key={id} className="list-group-item"><img src={item.imagen} alt={item.nombre} width={48} /> {item.nombre} ={'>'} ${item.precio}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
            <div className="row">
                {
                    productos.map((item, id) => (
                        <div key={id} className="col-md-3">
                            <div className="card text-center border border-0 rounded-4 shadow p-3 mb-5 bg-body-white rounded">
                                <div className="text-center">
                                    <img src={item.imagen} alt={item.nombre} width={180} />
                                </div>
                                <div className="card-body">
                                    <h5 className="card-title fw-light fs-4">{item.nombre}</h5>
                                    <p className="card-text fw-light fs-3">${item.precio}</p>
                                    <a href="#" className="btn btn-danger text-white fw-bold">Agregar</a>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Listas
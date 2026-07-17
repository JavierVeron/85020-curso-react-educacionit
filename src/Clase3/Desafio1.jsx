import { useEffect, useState } from "react";

const Desafio1 = () => {
    const [usuarios, setUsuarios] = useState([]);
    const url = "https://jsonplaceholder.typicode.com/users";
    
    useEffect(() => {
        fetch(url)
        .then(response => response.json())
        .then(data => {
            setUsuarios(data)
        })
    }, [])

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Desafio #1</h1>
                    <ul>
                        {
                            usuarios.map(item => (
                                <li key={item.id}>{item.name} ({item.email})</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Desafio1
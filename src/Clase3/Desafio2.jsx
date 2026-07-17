import { useEffect, useState } from "react";

const Desafio2 = () => {
    const [posts, setPosts] = useState([]);
    const url = "https://jsonplaceholder.typicode.com/posts";
    
    useEffect(() => {
        fetch(url)
        .then(response => response.json())
        .then(data => {
            setPosts(data);
        })
    }, [])

    return (
        <div className="container my-5">
            <div className="row">
                <h1 className="fw-bold">Desafio #2</h1>
                {
                    posts.map(item => (
                        <div key={item.id} className="col-md-3">
                            <div className="card mb-3 border border-0 shadow-sm p-3 mb-5 bg-body-tertiary rounded">
                                <div className="card-body">
                                    <h5 className="card-title fw-bold">{item.title}</h5>
                                    <p className="card-text">{item.body}</p>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Desafio2
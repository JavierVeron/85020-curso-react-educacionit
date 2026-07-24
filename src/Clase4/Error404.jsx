import { Link } from "react-router-dom"

const Error404 = () => {
    return (
        <div className="container my-5">
            <div className="row">
                <div className="col text-end">
                    <img src="https://static.educacionit.com/educacionit/assets/error-404-vector.svg" alt="Error 404" width={240} />
                </div>
                <div className="col d-flex align-items-center">
                    <div>
                        <h1 className="colorAzul fw-bold">Error 404</h1>
                        <h2 className="colorAzul fw-bold">UPS!</h2>
                        <p>La página que estás intentando acceder no se encuentra en el servidor.</p>
                        <p><Link to={"/"} className="btn colorFondoAzul text-white">Volver</Link></p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Error404
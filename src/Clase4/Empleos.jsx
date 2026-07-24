import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"

const Empleos = ({isLoggedIn}) => {
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/", {replace:true});
        }
    }, [isLoggedIn])

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col text-center">
                    <h1 className="fw-bold">Empleos IT</h1>
                    <p>En EducaciónIT te ofrecemos una experiencia de capacitación flexible y validada, que se adapta a los objetivos estratégicos de tu compañía.</p>
                    <p><Link to={"/"} className="btn btn-primary">Volver a la Página Principal</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Empleos
import { Link, Navigate } from "react-router-dom"

const Corporate = ({isLoggedIn}) => {
    if (!isLoggedIn) {
        return (
            <Navigate to={"/"} />
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col text-center">
                    <h1 className="fw-bold">Impulsa el talento de tu empresa en la era de la IA</h1>
                    <p>En EducaciónIT te ofrecemos una experiencia de capacitación flexible y validada, que se adapta a los objetivos estratégicos de tu compañía.</p>
                    <p><Link to={"/"} className="btn btn-primary">Volver a la Página Principal</Link></p>
                </div>
            </div>
        </div>
    )
}

export default Corporate
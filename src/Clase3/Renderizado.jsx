const EstaLogueado = () => {
    return (
        <h2 className="fw-bold text-success">OK! Estas logueado!</h2>
    )
}

const NoEstaLogueado = () => {
    return (
        <h2 className="fw-bold text-danger">Error! No estás logueado!</h2>
    )
}

const Logueado = ({isLoggedIn, mensaje}) => {
    return (
        <h2 className={`fw-bold ${isLoggedIn ? "text-success" : "text-danger"}`}>{mensaje}</h2>
    )
}

const Renderizado = ({isLoggedIn}) => {
    /* if (!isLoggedIn) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col-md-6">
                        <h1 className="fw-bold text-danger">Error! No has iniciado sesión!</h1>
                    </div>
                </div>
            </div>
        )
    } */

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Rendering Condicional</h1>
                    {isLoggedIn ? <h2 className="fw-bold text-success">OK! Estas logueado!</h2> : ""}
                    {isLoggedIn && <h2 className="fw-bold text-success">OK! Estas logueado!</h2>}
                    {isLoggedIn ? <h2 className="fw-bold text-success">OK! Estas logueado!</h2> : <h2 className="fw-bold text-success">Error! No estás logueado!</h2>}
                    <h2 className="fw-bold text-success">{isLoggedIn ? "OK! Estas logueado!" : "Error! No estás logueado!"}</h2>
                    <h2 className={`fw-bold ${isLoggedIn ? "text-success" : "text-danger"}`}>{isLoggedIn ? "OK! Estas logueado!" : "Error! No estás logueado!"}</h2>
                    {isLoggedIn ? <EstaLogueado /> : <NoEstaLogueado />}
                    {isLoggedIn ? <Logueado isLoggedIn={isLoggedIn} mensaje={"OK! Estas logueado!"} /> : <Logueado isLoggedIn={isLoggedIn} mensaje={"Error! No estás logueado!"} />}
                </div>
            </div>
        </div>
    )
}

export default Renderizado
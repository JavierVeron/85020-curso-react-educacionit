// Props como objeto
/* const Props = (prop) => {
    console.log(prop)
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Props</h1>
                    <h3>{prop.academia}</h3>
                    <p>Curso de <b>{prop.curso}</b> ${prop.precio} pesos</p>
                </div>
            </div>
        </div>
    )
} */

// Desestructurando las propiedads de las Props
const Props = ({academia, curso, precio, children}) => {
    return (
        <div className="container">
            <div className="row">
                <div className="col-md-6">
                    {children}
                    <hr />
                    <h1 className="fw-bold">Props</h1>
                    <h3>{academia}</h3>
                    <p>Curso de <b>{curso}</b> ${precio} pesos</p>
                </div>
            </div>
        </div>
    )
}

export default Props
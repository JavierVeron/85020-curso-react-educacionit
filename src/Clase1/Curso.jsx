const Curso = () => {
    let nombreCurso = "Curso de React JS (FrontEnd)";
    let descripcionCurso = "Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.";
    // Creamos un Objeto
    /* const producto = {id:1, nombre:"Coca Cola", precio:5000};
    console.log(producto); */

    // Creamos un objeto con las propiedades de CSS
    const estilos = {color:"green", fontWeight:"bold", fontSize:"11px", textTransform:"uppercase"}

    return (
        <>
            <h3 style={{color:"grey", fontWeight:"bold" }}>{nombreCurso.toUpperCase()}</h3>
            <p style={estilos}>{descripcionCurso}</p>
        </>
    )
}

export default Curso
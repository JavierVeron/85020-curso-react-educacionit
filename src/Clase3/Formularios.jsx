import { use, useState } from "react"

const Formularios = () => {
    const [email, setEmail] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [emailError, setEmailError] = useState("");
    const [contrasenaError, setContrasenaError] = useState("");

    // Opción #1 => Botón del Form tipo "button" y evento onClick
    /* const enviarFormulario = () => {
        if (email == "") {
            setEmailError("Debe ingresar un valor en el Campo Email!");
            return false;
        } else {
            setEmailError("");
        }

        if (contrasena == "") {
            setContrasenaError("Debe ingresar un valor en el Campo Contraseña!");
            return false;
        } else {
            setContrasenaError("");
        }

        document.getElementById("form1").submit();
    } */

    // Opción #2 => Botón del Form tipo "submit" y evento onClick (o también podemos usarlo en el evento onSubmit del Form)
    const enviarFormulario = (e) => {
        e.preventDefault(); // Detiene el envío del Formulario

        if (email == "") {
            setEmailError("Debe ingresar un valor en el Campo Email!");
            return false;
        } else {
            setEmailError("");
        }

        if (contrasena == "") {
            setContrasenaError("Debe ingresar un valor en el Campo Contraseña!");
            return false;
        } else {
            setContrasenaError("");
        }

        document.getElementById("form1").submit();
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1 className="fw-bold">Formularios</h1>
                    <form id="form1" onSubmit={enviarFormulario}>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="text" className="form-control" value={email} onInput={(e) => setEmail(e.target.value)} />
                            <div className="text-danger">{emailError}</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input type="password" className="form-control" value={contrasena} onInput={(e) => setContrasena(e.target.value)} />
                            <div className="text-danger">{contrasenaError}</div>
                        </div>
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Formularios
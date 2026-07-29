import { useContext } from "react"
import { Link } from "react-router-dom"
import { ThemeContext } from "../Clase6/context/ThemeContext"

const NavBar = () => {
    const {darkMode, switchDarkMode} = useContext(ThemeContext);

    return (
        <ul className={`nav ${darkMode ? "text-white" : "text-secondary"}`}>
            <li className="nav-item">
                <Link to={"/cursos"} className={`nav-link ${darkMode ? "text-white" : "text-secondary"}`}>Cursos y Carreras</Link>
            </li>
            <li className="nav-item">
                <Link to={"/empleos"} className={`nav-link ${darkMode ? "text-white" : "text-secondary"}`}>Empleos</Link>
            </li>
            <li className="nav-item">
                <Link to={"/corporate"} className={`nav-link ${darkMode ? "text-white" : "text-secondary"}`}>Corporate Trainning</Link>
            </li>
            <li className="nav-item d-flex align-items-center">
                <div className="form-check form-switch">
                    <input className="form-check-input" type="checkbox" role="switch" checked={darkMode ? true : false} onChange={switchDarkMode} />
                    <label className="form-check-label">Modo Dark</label>
                </div>
            </li>
        </ul>
    )
}

export default NavBar
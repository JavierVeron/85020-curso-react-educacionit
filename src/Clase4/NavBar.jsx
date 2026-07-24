import { Link } from "react-router-dom"

const NavBar = () => {
    return (
        <ul className="nav">
            <li className="nav-item">
                <Link to={"/cursos"} className="nav-link text-secondary">Cursos y Carreras</Link>
            </li>
            <li className="nav-item">
                <Link to={"/empleos"} className="nav-link text-secondary">Empleos</Link>
            </li>
            <li className="nav-item">
                <Link to={"/corporate"} className="nav-link text-secondary">Corporate Trainning</Link>
            </li>
        </ul>
    )
}

export default NavBar
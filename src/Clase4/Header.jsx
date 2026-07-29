import { useContext } from "react";
import { ThemeContext } from "../Clase6/context/ThemeContext";
import { CartContext } from "../Clase6/context/CartContext";
import { Link } from "react-router-dom";
import Logo from "./Logo"
import NavBar from "./NavBar"

const Header = () => {
    const {darkMode} = useContext(ThemeContext);
    const {totalProductos} = useContext(CartContext);

    return (
        <div className={`container my-5 py-2 ${darkMode ? "bg-secondary" : ""}`}>
            <div className="row">
                <div className="col-md-2">
                    <Logo />
                </div>
                <div className="col-md-9">
                    <NavBar />
                </div>
                <div className="col-md-1 d-flex justify-content-end align-items-center">
                    <Link to={"/carrito"} className="btn btn-light position-relative">
                        <i className="bi bi-cart"></i>
                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">{totalProductos()}</span>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Header
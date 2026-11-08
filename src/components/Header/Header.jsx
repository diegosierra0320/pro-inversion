import { useLocation, useNavigate } from "react-router-dom";
import "./Header.css"

function Header() {

    const location = useLocation();
    const navigate = useNavigate();

    const isLoginPage = location.pathname === "/";
    
        return (
            <header className="header">
                <div className="header-logo">Sierra Inversiones</div>
                <nav className="header-nav">
                    <p>Inicio</p>
                    <p>Caracteristicas</p>
                    <p>Precios</p>
                    <p>Soporte</p>
                </nav>

                {!isLoginPage && (
                    <div className="header-button-container">
                        <button className="header-button"
                        onClick={() => navigate("/")}
                        >
                        Iniciar sesión
                        </button> 
                    </div>
                )}
            </header>
        )
}

export default Header;
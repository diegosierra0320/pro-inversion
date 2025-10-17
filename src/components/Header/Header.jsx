import "./Header.css"

function Header() {

    return(
        <header className="header">
            <div className="header-logo">Pro Inversion</div>
            <nav className="header-nav">
                <p>Inicio</p>
                <p>Caracteristicas</p>
                <p>Precios</p>
                <p>Soporte</p>
            </nav>
            <div className="header-button-container">
                <button className="header-button">Iniciar sesión</button> 
            </div>
        </header>
    )
    
}

export default Header;
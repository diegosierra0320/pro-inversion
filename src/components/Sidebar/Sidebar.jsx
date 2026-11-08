import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import './Sidebar.css';
import { useSelector } from "react-redux";

const Sidebar = () => {

    const location = useLocation();
    const user = useSelector((state) => state.user.data);
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        setIsMenuOpen(false);
    }, [location.pathname]);

    const logout = () => {
        localStorage.clear();
        navigate("/");
    }

    const navigateTo = (path) => {
        navigate(path);
        setIsMenuOpen(false);
    };

    return (
            <>
            <button
                className="sidebar-menu-toggle"
                type="button"
                aria-label={isMenuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
                aria-expanded={isMenuOpen}
                aria-controls="main-navigation"
                onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            >
                <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
            </button>
            {isMenuOpen && <button className="sidebar-menu-backdrop" type="button" aria-label="Cerrar menú" onClick={() => setIsMenuOpen(false)} />}
            <div className={`sidebar-saving${isMenuOpen ? ' is-open' : ''}`}>
                <div className='user-name-saving'>
                    <p>
                        <span style={{ fontSize: '50px' }} className="material-symbols-outlined">account_circle</span>
                        {user?.name + " " + user?.last_name}
                    </p>
                </div>
                <nav id="main-navigation" aria-label="Navegación principal">
                    <div className='nav-links-top'>

                        {location.pathname === "/saving" ? (
                            <a className="active" href="/saving" onClick={() => navigateTo('/saving')}>
                            <span className="material-symbols-outlined">trending_up</span>
                            Inversiones
                            </a>
                            ) : (
                            <a href="/saving" onClick={() => navigateTo('/saving')}>
                            <span className="material-symbols-outlined">trending_up</span>
                            Inversiones
                            </a>)
                        }

                        {location.pathname === "/credits" ? (
                               <a className="active" href="/credits" onClick={() => navigateTo('/credits')}>
                            <span className="material-symbols-outlined">credit_card</span>
                            Creditos
                            </a>
                            ) : (
                                <a href="/credits" onClick={() => navigateTo('/credits')}>
                                    <span className="material-symbols-outlined">credit_card</span>
                                    Creditos
                                </a>
                            )
                        }

                        {location.pathname === "/profile" ? (
                               <a className="active" href="/profile" onClick={() => navigateTo('/profile')}>
                            <span className="material-symbols-outlined">person</span>
                            Perfil
                            </a>
                            ) : (
                                <a href="/profile" onClick={() => navigateTo('/profile')}>
                                    <span className="material-symbols-outlined">person</span>
                                    Perfil
                                </a>
                            )
                        }                         
                    
                    </div>

                    <div className='nav-links-bottom'>
                        <a href="#" onClick={(event) => { event.preventDefault(); logout(); }}>
                            <span className="material-symbols-outlined">logout</span>
                            Cerrar Sesion
                        </a>
                    </div>
                </nav>
            </div>
            </>
    );
}

export default Sidebar;
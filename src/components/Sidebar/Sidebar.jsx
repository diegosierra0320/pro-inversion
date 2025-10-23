import { useLocation, useNavigate } from "react-router-dom";
import './Sidebar.css';
import { useSelector } from "react-redux";

const Sidebar = () => {

    const location = useLocation();
    const isSavingPage = location.pathname === "/saving";
    const isCreditsPage = location.pathname === "/credits";
    const user = useSelector((state) => state.user.data);
    const navigate = useNavigate();

    const logout = () => {
        localStorage.clear();
        navigate("/");
    }

    return (
            <div className="sidebar-saving">
                <div className='user-name-saving'>
                    <p>
                        <span style={{ fontSize: '50px' }} className="material-symbols-outlined">account_circle</span>
                        {user?.name + " " + user?.last_name}
                    </p>
                </div>
                <nav>
                    <div className='nav-links-top'>
                    <a href="#">
                        <span className="material-symbols-outlined">home</span>
                        Inicio
                        </a>
                        <a href="#">
                            <span className="material-symbols-outlined">account_balance</span>
                            Transacciones
                        </a>

                        {!isSavingPage && (
                            <a href="/saving">
                            <span className="material-symbols-outlined">trending_up</span>
                            Inversiones
                            </a>
                        )}

                        {!isCreditsPage && (
                            <a href="/credits">
                            <span className="material-symbols-outlined">credit_card</span>
                            Creditos
                            </a>
                        )}                      
                    
                        <a href="#">
                            <span className="material-symbols-outlined">person</span>
                            Perfil
                        </a>
                    </div>

                    <div className='nav-links-bottom'>
                        <a href="#" onClick={logout}>
                            <span className="material-symbols-outlined">logout</span>
                            Cerrar Sesion
                        </a>
                    </div>
                </nav>
            </div>
    );
}

export default Sidebar;
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const AccessRoutes = ({ children }) => {

    //const token = localStorage.getItem('token');

    const user = useSelector((state) => state.user.data);

    return user ? children : <Navigate to="/" />;
}

export default AccessRoutes;
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { isTokenExpired } from "../utility/readToken"

const ProtectedRoute = ({ children }) => {
    //const token = useSelector(state => state.auth.token);
    const token = localStorage.getItem("token")

    if (!token) {
        return <Navigate to="/" />
    }

    if (token) {
        if (isTokenExpired(token)) {
            return <Navigate to="/" />
        }
        else {
            return children
        }
    }



   // return token ? children : <Navigate to="/" />;
};

export default ProtectedRoute;
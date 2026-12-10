import { useAuth } from "../context/AuthContext";
import { Navigate, useLocation } from 'react-router-dom'

function ProtectedRoute({children, allowedRoles}){
    const {user} = useAuth()
    const {pathname, search} = useLocation()
    if(!user)
        return <Navigate to="/login" replace state={{ returnTo: pathname + search, allowedRoles }} />

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    return children

}

export default ProtectedRoute

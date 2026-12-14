import { Navigate, Outlet, useLocation } from "react-router";
import { useAuth } from "../auth";

function ProtectedRoute() {

    const { user } = useAuth();

    const location = useLocation();

    const from = location.pathname + location.search + location.hash;

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
                state={{ from: from }}
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;
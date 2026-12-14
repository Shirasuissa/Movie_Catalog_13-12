import { NavLink, Outlet } from "react-router";
import { useAuth } from "../auth";

function Layout() {

    const { user, logout } = useAuth();

    return (
        <div>
            <nav>
                <NavLink to="/" end>Home</NavLink>

                <NavLink to="/movies">Movies</NavLink>

                {user ? (
                    <div className="auth-menu">
                        <span>Hello, {user.name}</span>

                        <button onClick={logout}>
                            Logout
                        </button>
                    </div>
                ) : (
                    <NavLink to="/login">Login</NavLink>
                )}

            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;
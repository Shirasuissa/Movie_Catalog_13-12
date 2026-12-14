import { useState } from "react";
import { useAuth } from "../auth";
import { useNavigate, useLocation } from "react-router";

function Login() {

    const [name, setName] = useState("");

    const { login } = useAuth();

    const navigate = useNavigate();

    const location = useLocation();

    const from = location.state?.from || "/movies";

    function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === "") {
            return;
        }

        login(name.trim());

        navigate(from, { replace: true });
    }

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Enter your name"
                />

                <button type="submit">
                    Login
                </button>

            </form>
        </div>
    );
}

export default Login;
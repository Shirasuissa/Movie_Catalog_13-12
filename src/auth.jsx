import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);

    function login(name) {
        setUser({ name: name });
    }

    function logout() {
        setUser(null);
    }

    const authData = {
        user: user,
        login: login,
        logout: logout
    };

    return (
        <AuthContext.Provider value={authData}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
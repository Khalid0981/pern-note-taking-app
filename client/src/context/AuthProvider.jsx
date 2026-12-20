import { useEffect, useState } from "react";

import api from "../utils/axios.js";
import { AuthContext } from "./authContext.js";

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(() => Boolean(localStorage.getItem("token")));

    useEffect(() => {
        const handleUnauthorized = () => {
            setUser(null);
        };

        window.addEventListener("auth:unauthorized", handleUnauthorized);
        return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
    }, []);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            return;
        }

        let active = true;

        const verifySession = async () => {
            try {
                const res = await api.get("/auth/me");
                if (active) setUser(res.data.user);
            } catch {
                localStorage.removeItem("token");
                if (active) setUser(null);
            } finally {
                if (active) setLoading(false);
            }
        };

        verifySession();
        return () => {
            active = false;
        };
    }, []);

    const login = async (email, password) => {
        const res = await api.post("/auth/login", { email, password });
        localStorage.setItem("token", res.data.token);
        setUser(res.data.user);
        return res.data.user;
    };

    const register = async (name, email, password) => {
        const res = await api.post("/auth/register", { name, email, password });
        localStorage.setItem("token", res.data.token);
        setUser(res.data.user);
        return res.data.user;
    };

    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;

import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // check login when app loads
    const checkAuth = async () => {
        try {
            const res = await fetch("http://localhost:3000/api/auth/me", {
                credentials: "include"
            });

            if (!res.ok) throw new Error("Not authenticated");

            const data = await res.json();
            setUser(data);
            console.log(data)
        } catch (err) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkAuth();
    }, []);

    // login
    const login = async (formData) => {
        const res = await fetch("http://localhost:3000/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify(formData)
        });

        if (!res.ok) {
            throw new Error("Login failed");
        }

        const data = await res.json();
        setUser(data.user);

        return data;
    };

    // logout
    const logout = async () => {
        await fetch("http://localhost:3000/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                loading,
                isAuthenticated: user !== null,
                isAdmin : user?.isAdmin === "admin"
            }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
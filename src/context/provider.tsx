import { useState, type ReactNode } from "react";
import { AuthContext } from ".";
import api from "@/api/axios";
import { isAxiosError } from "axios";
import type { LoginResponse } from "@/types/types";

export interface Props {
    children: ReactNode;
}

const AuthContextProvider = ({ children }: Props) => {
    const [token, setToken] = useState(() => {
        const storedToken = localStorage.getItem("token");
        if (!storedToken) return null;

        return storedToken;
    });

    const login = async (email: string, password: string) => {
        const { data } = await api.post<LoginResponse>("/login", {
            email,
            password,
        });

        localStorage.setItem("token", data.token);
        setToken(data.token);
    };

    const methods = {
        login,
    };

    return (
        <AuthContext.Provider value={methods}>{children}</AuthContext.Provider>
    );
};

export default AuthContextProvider;

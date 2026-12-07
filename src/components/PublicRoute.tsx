import type { ReactNode } from "react";
import { Navigate } from "react-router";

interface Props {
    children: ReactNode;
}

export default function PublicRoute({ children }: Props) {
    const token = localStorage.getItem("token");
    if (token) {
        return <Navigate to="/dashboard" replace />;
    }

    return <>{children}</>;
}

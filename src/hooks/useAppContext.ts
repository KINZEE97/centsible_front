import { AuthContext } from "@/context";
import { useContext } from "react";

export const useAppContext = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("Some error occurred");
    }
    return context;
};

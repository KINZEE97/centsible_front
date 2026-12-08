import api from "@/api/axios";
import { useEffect } from "react";

export default function Dashboard() {
    useEffect(() => {
        async function testRequest() {
            try {
                const response = await api.get("/categories");
                console.log("status:", response.status);
                console.log("data:", response.data);
            } catch (error) {
                console.error("falhou:", error);
            }
        }

        testRequest();
    }, []);
    return (
        <main>
            <h1>Dashboard</h1>
        </main>
    );
}

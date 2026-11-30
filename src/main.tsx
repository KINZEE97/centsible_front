import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <div className="mx-auto w-full max-w-7xl px-6">
            <App />
        </div>
    </StrictMode>,
);

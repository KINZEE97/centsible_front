import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "./components/ui/sonner.tsx";
import AuthContextProvider from "./context/provider.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <AuthContextProvider>
            <div className="mx-auto w-full max-w-7xl px-6">
                <App />
                <Toaster
                    position="bottom-right"
                    toastOptions={{
                        unstyled: true,
                        classNames: {
                            error: "bg-destructive text-destructive-foreground flex items-center gap-2 rounded-md p-4 shadow-lg",
                            success:
                                "bg-primary text-primary-foreground flex items-center gap-2 rounded-md p-4 shadow-lg",
                        },
                    }}
                />
            </div>
        </AuthContextProvider>
    </StrictMode>,
);

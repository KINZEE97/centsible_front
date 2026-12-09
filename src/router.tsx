import { createBrowserRouter } from "react-router";
import RootLayout from "./components/RootLayout";
import LandingPage from "./pages/LandingPage";
import ResourcesPage from "./pages/ResourcesPage";
import HowWorksPage from "./pages/HowWorksPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import CategoryPage from "./pages/CategoryPage";
import SidebarComp from "./components/SidebarComp";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            { index: true, element: <LandingPage /> },
            { path: "resources", element: <ResourcesPage /> },
            { path: "how-it-works", element: <HowWorksPage /> },
        ],
    },
    {
        path: "login",
        children: [
            {
                index: true,
                element: (
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                ),
            },
        ],
    },
    { path: "register", element: <Register /> },
    {
        path: "dashboard",
        children: [
            {
                index: true,
                element: (
                    <SidebarComp>
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    </SidebarComp>
                ),
            },
        ],
    },
    {
        path: "categories",
        children: [
            {
                index: true,
                element: (
                    <SidebarComp>
                        <ProtectedRoute>
                            <CategoryPage />
                        </ProtectedRoute>
                    </SidebarComp>
                ),
            },
        ],
    },
]);

export default router;

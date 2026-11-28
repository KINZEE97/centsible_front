import { Outlet } from "react-router";

export default function RootLayout() {
    return (
        <>
            <h1>This is the root Layout</h1>
            <Outlet />
        </>
    );
}

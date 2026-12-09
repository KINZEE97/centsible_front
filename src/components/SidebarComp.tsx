import type { ReactNode } from "react";
import { SidebarProvider } from "./ui/sidebar";
import AuthLayout from "./AuthLayout";

interface SidebarProps {
    children: ReactNode;
}

export default function SidebarComp({ children }: SidebarProps) {
    return (
        <SidebarProvider>
            <AuthLayout />
            <main>{children}</main>
        </SidebarProvider>
    );
}

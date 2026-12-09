import logo from "@/assets/centsible-logo.svg";
import {
    Sidebar,
    SidebarContent,
    SidebarHeader,
    SidebarGroup,
} from "@/components/ui/sidebar";
import { NavLink } from "react-router";

const links = [
    { label: "Dashboard", to: "/dashboard" },
    { label: "Categories", to: "/categories" },
    { label: "Transactions", to: "/transactions" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
        ? "font-semibold text-sidebar-primary bg-sidebar-accent rounded-lg border p-1"
        : "text-muted-foreground hover:text-foreground";
export default function AuthLayout() {
    return (
        <Sidebar>
            <SidebarHeader>
                <img src={logo} alt="centsible logo" />
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup className="ml-4 gap-2">
                    {links.map(({ to, label }) => (
                        <NavLink to={to} className={linkClass}>
                            {label}
                        </NavLink>
                    ))}
                </SidebarGroup>
            </SidebarContent>
        </Sidebar>
    );
}

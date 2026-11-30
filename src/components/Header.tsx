import { Link, NavLink } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import logo from "@/assets/centsible-logo.svg";

const links = [
    { to: "/resources", label: "Resources" },
    { to: "/how-it-works", label: "How it works" },
];

export default function Header() {
    return (
        <header>
            <div className=" flex h-16 w-full items-center justify-between px-6">
                <Link to="/">
                    <img src={logo} alt="Centsible" className="h-8" />
                </Link>

                <nav
                    aria-label="principal"
                    className="hidden items-center gap-8 md:flex"
                >
                    {links.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                isActive
                                    ? "font-semibold text-primary"
                                    : "text-muted-foreground hover:text-foreground"
                            }
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <Link
                        to="/login"
                        className={`${buttonVariants({ variant: "outline" })}`}
                    >
                        Login
                    </Link>
                    <Link
                        to="/register"
                        className={`${buttonVariants()} hidden sm:inline-flex`}
                    >
                        Register
                    </Link>
                </div>
            </div>
        </header>
    );
}

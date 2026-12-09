import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import logo from "@/assets/centsible-logo.svg";

const links = [
    { to: "/resources", label: "Resources" },
    { to: "/how-it-works", label: "How it works" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
        ? "font-semibold text-primary"
        : "text-muted-foreground hover:text-foreground";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header>
            <div className="flex h-16 w-full items-center justify-between px-6">
                <Link to="/">
                    <img src={logo} alt="Centsible" />
                </Link>

                <nav
                    aria-label="Main"
                    className="hidden items-center gap-8 md:flex"
                >
                    {links.map(({ to, label }) => (
                        <NavLink key={to} to={to} className={linkClass}>
                            {label}
                        </NavLink>
                    ))}

                    <div className="flex items-center gap-2">
                        <Link
                            to="/login"
                            className={buttonVariants({ variant: "outline" })}
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            className={`${buttonVariants()} hidden sm:inline-flex`}
                        >
                            Register
                        </Link>

                        <Sheet open={open} onOpenChange={setOpen}>
                            <SheetTrigger>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="md:hidden"
                                    aria-label="Open menu"
                                >
                                    <Menu />
                                </Button>
                            </SheetTrigger>

                            <SheetContent side="right">
                                <SheetHeader>
                                    <SheetTitle>Menu</SheetTitle>
                                    <SheetDescription className="sr-only">
                                        Site navigation
                                    </SheetDescription>
                                </SheetHeader>

                                <nav
                                    aria-label="Mobile"
                                    className="flex flex-col gap-4 px-4"
                                >
                                    {links.map(({ to, label }) => (
                                        <NavLink
                                            key={to}
                                            to={to}
                                            onClick={() => setOpen(false)}
                                            className={(state) =>
                                                `${linkClass(state)} py-2 text-lg`
                                            }
                                        >
                                            {label}
                                        </NavLink>
                                    ))}
                                    <Link
                                        to="/register"
                                        onClick={() => setOpen(false)}
                                        className={`${buttonVariants()} sm:hidden`}
                                    >
                                        Register
                                    </Link>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </nav>
            </div>
        </header>
    );
}

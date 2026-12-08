import { useState } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logo from "@/assets/centsible-logo.svg";
import { motion } from "motion/react";
import type { SubmitEvent } from "react";
import { useAppContext } from "@/hooks/useAppContext";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { getApiError } from "@/lib/apiErrors";
import { Spinner } from "@/components/ui/spinner";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAppContext();
    const navigate = useNavigate();

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        // login logic
        try {
            await login(email, password);
            navigate("/dashboard");
        } catch (error) {
            const apiError = getApiError(error);
            toast.error(apiError.message);

            console.error("Error logging in: ", error);
        } finally {
            setEmail("");
            setPassword("");
            setLoading(false);
        }
    }

    return (
        <main className="grid min-h-screen md:grid-cols-2">
            <section className="hidden flex-col justify-center gap-5 bg-secondary p-16 md:flex">
                <Link to="/">
                    <img
                        src={logo}
                        alt="Centsible"
                        className="h-10 self-start"
                    />
                </Link>
                <h1 className="max-w-sm text-4xl font-bold leading-tight">
                    Organize your money, cent by cent
                </h1>
                <p className="max-w-sm text-lg text-muted-foreground">
                    Your expense control all in one place
                </p>
            </section>

            <motion.section
                className="px-6 py-10 flex items-center justify-center"
                animate={{ opacity: [0, 1], x: [-100, 0] }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-full max-w-sm space-y-6">
                    <img src={logo} alt="Centsible" className="h-8 md:hidden" />

                    <div>
                        <h2 className="text-2xl font-bold">Login</h2>
                        <p className="text-muted-foreground">
                            Access your Centsible account
                        </p>
                    </div>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div className="space-y-2">
                            <Label htmlFor="email">E-mail</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={loading}
                        >
                            {loading ? (
                                <Spinner className="animate-spin" />
                            ) : (
                                "Login"
                            )}
                        </Button>
                    </form>

                    <p className="text-center text-sm text-muted-foreground">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="font-semibold text-primary"
                        >
                            Create account
                        </Link>
                    </p>
                </div>
            </motion.section>
        </main>
    );
}

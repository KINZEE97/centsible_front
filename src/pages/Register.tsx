import { useRef, useState } from "react";
import type { SubmitEvent } from "react";
import { Link } from "react-router";
import { Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { passwordRules } from "@/lib/passwordRules";
import { motion } from "motion/react";
import logo from "@/assets/centsible-logo.svg";
import { getApiError } from "@/lib/apiErrors";
import api from "@/api/axios";
import type { RegisterResponse } from "@/types/types";

export default function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [confirmTouched, setConfirmTouched] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const passwordRef = useRef<HTMLInputElement>(null);
    const confirmRef = useRef<HTMLInputElement>(null);

    const rulesStatus = passwordRules.map((rule) => ({
        ...rule,
        ok: rule.test(password),
    }));
    const passwordValid = rulesStatus.every((rule) => rule.ok);
    const passwordsMatch = password === confirmPassword;

    const showPasswordError = submitted && !passwordValid;
    const showMismatch =
        !passwordsMatch &&
        (submitted || (confirmTouched && confirmPassword.length > 0));

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitted(true);

        if (!passwordValid) {
            passwordRef.current?.focus();
            return;
        }

        if (!passwordsMatch) {
            confirmRef.current?.focus();
            return;
        }

        try {
            setIsLoading(true);
            const payload = { name, email, password };
            const response = await api.post<RegisterResponse>(
                "/register",
                payload,
            );

            console.log(response);

            toast.success(response.data.message);

            return console.log(response.data.message);
        } catch (error) {
            const apiError = getApiError(error);

            toast.error(apiError.message);
            return;
        } finally {
            setName("");
            setEmail("");
            setPassword("");
            setIsLoading(false);
            setConfirmPassword("");
            setSubmitted(false);
            setConfirmTouched(false);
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
                animate={{ opacity: [0, 1], x: [100, 0] }}
                transition={{ duration: 0.5 }}
            >
                <div className="w-full max-w-sm space-y-6">
                    <img src={logo} alt="Centsible" className="h-8 md:hidden" />

                    <div>
                        <h2 className="text-2xl font-bold">Create Account</h2>
                        <p className="text-muted-foreground">
                            Start your financial control with Centsible
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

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
                                ref={passwordRef}
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                aria-describedby="password-rules"
                                aria-invalid={showPasswordError}
                                required
                            />
                            <ul
                                id="password-rules"
                                className="space-y-1 text-sm"
                            >
                                {rulesStatus.map(({ id, label, ok }) => (
                                    <li
                                        key={id}
                                        className={`flex items-center gap-2 ${
                                            ok
                                                ? "text-income"
                                                : "text-muted-foreground"
                                        }`}
                                    >
                                        {ok ? (
                                            <Check
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                        ) : (
                                            <Circle
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                        )}
                                        {label}
                                        <span className="sr-only">
                                            {ok ? "(met)" : "(not met)"}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                            {showPasswordError && (
                                <p
                                    role="alert"
                                    className="text-sm text-destructive"
                                >
                                    Password does not meet the requirements
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirm-password">
                                Confirm Password
                            </Label>
                            <Input
                                ref={confirmRef}
                                id="confirm-password"
                                name="confirm-password"
                                type="password"
                                autoComplete="new-password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(e.target.value)
                                }
                                onBlur={() => setConfirmTouched(true)}
                                aria-describedby="confirm-error"
                                aria-invalid={showMismatch}
                                required
                            />
                            {showMismatch && (
                                <p
                                    id="confirm-error"
                                    role="alert"
                                    className="text-sm text-destructive"
                                >
                                    Passwords do not match
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <Spinner className="animate-spin " />
                            ) : (
                                "Register"
                            )}
                        </Button>
                    </form>

                    <p className="text-center text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="font-semibold text-primary"
                        >
                            Sign in
                        </Link>
                    </p>
                </div>
            </motion.section>
        </main>
    );
}

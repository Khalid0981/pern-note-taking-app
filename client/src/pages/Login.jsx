import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";

import { useAuth } from "../context/authContext.js";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        const normalizedEmail = email.trim();

        if (!normalizedEmail || !password) {
            setErrorMsg("Email and password are required");
            return;
        }

        setSubmitting(true);
        try {
            await login(normalizedEmail, password);
            toast.success("Welcome back!");
            navigate("/");
        } catch (error) {
            console.error("Login error:", error);
            const message = error.response?.data?.message || "Failed to sign in";
            setErrorMsg(message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-md">
                <h1 className="text-3xl font-bold text-primary font-mono tracking-tight text-center mb-6">
                    Note Taking App
                </h1>

                <div className="card bg-base-100 shadow-lg border border-base-content/5">
                    <div className="card-body">
                        <h2 className="card-title text-2xl mb-1">Sign In</h2>
                        <p className="text-sm text-base-content/70 mb-4">
                            Access your personal notes securely.
                        </p>

                        {errorMsg && (
                            <div role="alert" className="alert alert-error alert-soft text-sm mb-2">
                                <span>{errorMsg}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="form-control">
                                <label htmlFor="login-email" className="label">
                                    <span className="label-text font-medium">Email</span>
                                </label>
                                <input
                                    id="login-email"
                                    type="email"
                                    autoFocus
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    className="input input-bordered w-full"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errorMsg) setErrorMsg("");
                                    }}
                                />
                            </div>

                            <div className="form-control">
                                <label htmlFor="login-password" className="label">
                                    <span className="label-text font-medium">Password</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="login-password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        className="input input-bordered w-full pr-11"
                                        value={password}
                                        onChange={(e) => {
                                            setPassword(e.target.value);
                                            if (errorMsg) setErrorMsg("");
                                        }}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-ghost btn-xs btn-circle absolute right-2 top-1/2 -translate-y-1/2"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                        onClick={() => setShowPassword((prev) => !prev)}
                                    >
                                        {showPassword ? (
                                            <EyeOffIcon className="size-4 text-base-content/60" />
                                        ) : (
                                            <EyeIcon className="size-4 text-base-content/60" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-full"
                                disabled={submitting}
                            >
                                {submitting ? "Signing in..." : "Sign In"}
                            </button>
                        </form>

                        <p className="text-sm text-center text-base-content/70 mt-4">
                            Don&apos;t have an account?{" "}
                            <Link to="/register" className="link link-primary font-medium">
                                Create one
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

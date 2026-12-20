import { useState } from "react";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";

import { useAuth } from "../context/authContext.js";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        const trimmedName = name.trim();
        const normalizedEmail = email.trim();

        if (!trimmedName || !normalizedEmail || !password) {
            setErrorMsg("All fields are required");
            return;
        }

        if (password.length < 8) {
            setErrorMsg("Password must be at least 8 characters");
            return;
        }

        setSubmitting(true);
        try {
            await register(trimmedName, normalizedEmail, password);
            toast.success("Account created successfully");
            navigate("/");
        } catch (error) {
            console.error("Register error:", error);
            const message = error.response?.data?.message || "Failed to create account";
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
                        <h2 className="card-title text-2xl mb-1">Create Account</h2>
                        <p className="text-sm text-base-content/70 mb-4">
                            Sign up to keep your notes private.
                        </p>

                        {errorMsg && (
                            <div role="alert" className="alert alert-error alert-soft text-sm mb-2">
                                <span>{errorMsg}</span>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="form-control">
                                <label htmlFor="register-name" className="label">
                                    <span className="label-text font-medium">Name</span>
                                </label>
                                <input
                                    id="register-name"
                                    type="text"
                                    autoFocus
                                    autoComplete="name"
                                    maxLength={100}
                                    placeholder="Your name"
                                    className="input input-bordered w-full"
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        if (errorMsg) setErrorMsg("");
                                    }}
                                />
                            </div>

                            <div className="form-control">
                                <label htmlFor="register-email" className="label">
                                    <span className="label-text font-medium">Email</span>
                                </label>
                                <input
                                    id="register-email"
                                    type="email"
                                    autoComplete="email"
                                    maxLength={255}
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
                                <label htmlFor="register-password" className="label">
                                    <span className="label-text font-medium">Password</span>
                                </label>
                                <div className="relative">
                                    <input
                                        id="register-password"
                                        type={showPassword ? "text" : "password"}
                                        autoComplete="new-password"
                                        minLength={8}
                                        maxLength={72}
                                        placeholder="At least 8 characters"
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
                                <span className="text-xs text-base-content/55 mt-1 block">
                                    Minimum 8 characters.
                                </span>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-full"
                                disabled={submitting}
                            >
                                {submitting ? "Creating account..." : "Create Account"}
                            </button>
                        </form>

                        <p className="text-sm text-center text-base-content/70 mt-4">
                            Already have an account?{" "}
                            <Link to="/login" className="link link-primary font-medium">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;

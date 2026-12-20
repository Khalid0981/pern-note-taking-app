import { useState } from "react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";

import { useAuth } from "../context/authContext.js";

const Register = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        const normalizedEmail = email.trim();

        if (!trimmedName || !normalizedEmail || !password) {
            toast.error("All fields are required");
            return;
        }

        if (password.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
        }

        setSubmitting(true);
        try {
            await register(trimmedName, normalizedEmail, password);
            toast.success("Account created successfully");
            navigate("/");
        } catch (error) {
            console.error("Register error:", error);
            toast.error(error.response?.data?.message || "Failed to create account");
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

                <div className="card bg-base-100 shadow-lg">
                    <div className="card-body">
                        <h2 className="card-title text-2xl mb-2">Create Account</h2>
                        <p className="text-sm text-base-content/70 mb-4">
                            Sign up to keep your notes private.
                        </p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="form-control">
                                <label htmlFor="register-name" className="label">
                                    <span className="label-text">Name</span>
                                </label>
                                <input
                                    id="register-name"
                                    type="text"
                                    autoComplete="name"
                                    maxLength={100}
                                    placeholder="Your name"
                                    className="input input-bordered w-full"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="form-control">
                                <label htmlFor="register-email" className="label">
                                    <span className="label-text">Email</span>
                                </label>
                                <input
                                    id="register-email"
                                    type="email"
                                    autoComplete="email"
                                    maxLength={255}
                                    placeholder="you@example.com"
                                    className="input input-bordered w-full"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="form-control">
                                <label htmlFor="register-password" className="label">
                                    <span className="label-text">Password</span>
                                </label>
                                <input
                                    id="register-password"
                                    type="password"
                                    autoComplete="new-password"
                                    minLength={8}
                                    maxLength={72}
                                    placeholder="At least 8 characters"
                                    className="input input-bordered w-full"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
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

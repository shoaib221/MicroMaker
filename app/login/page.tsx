"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/profile";
    const authError = searchParams.get("error");

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(
        authError ? "Authentication failed. Please try again." : ""
    );
    const [loading, setLoading] = useState(false);

    const handleCredentialsLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
            callbackUrl,
        });

        setLoading(false);

        if (res?.error) {
            setError("Invalid email or password.");
            return;
        }

        router.push(res?.url || callbackUrl);
        router.refresh();
    };

    const handleGoogleLogin = () => {
        signIn("google", { callbackUrl });
    };

    return (
        <div className="w-full bg-cover bg-center p-4" style={{ backgroundImage: `url(https://t4.ftcdn.net/jpg/09/02/53/81/360_F_902538150_JCEcejSQkRHHR7d5jE1nbmfhXHdcd9E3.jpg)` }} >

            <div className="max-w-[500px] mx-auto p-6 space-y-4 shadow rounded bg-(--color1) text-(--color2) opacity-90" >
                <h1 className="text-2xl font-bold text-center">Sign In</h1>

                {error && (
                    <p className="text-sm text-red-600 bg-red-50 p-3 rounded">{error}</p>
                )}

                <form onSubmit={handleCredentialsLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2"
                            placeholder="you@example.com"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border rounded-lg px-3 py-2"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white py-2 rounded-lg font-medium disabled:opacity-50"
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>
                </form>

                <div className="relative flex items-center justify-center">
                    <span className="border-t w-full" />
                    <span className="px-3 text-xs text-gray-500 uppercase bg-white">
                        Or
                    </span>
                    <span className="border-t w-full" />
                </div>

                <button
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full border py-2 rounded-lg font-medium hover:bg-gray-50"
                >
                    Continue with Google
                </button>

                <p className="text-sm text-center text-gray-600">
                    Don&apos;t have an account?{" "}
                    <Link href="/register" className="underline font-medium">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}
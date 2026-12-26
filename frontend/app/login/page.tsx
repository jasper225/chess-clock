"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import Link from "next/link";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      const body = JSON.stringify({ email, password });
      await api("/auth/login", { method: "POST", body });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="mx-auto mt-24 max-w-sm p-6" id="login-page">
      <h1 className="mb-4 text-2xl font-semibold">Chess Clock</h1>
      <form onSubmit={submit}>
        <input
          className="rounded border p-2"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          className="rounded border p-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="rounded bg-black p-2 text-white">
          Register
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">
        Need an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-black hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}

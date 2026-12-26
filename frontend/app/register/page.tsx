"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import Link from "next/link";
import "./register.css";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [firstName, setFirstname] = useState("");
  const [lastName, setLastname] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    try {
      const body = JSON.stringify({ email, firstName, lastName, password });
      await api("/auth/login", { method: "POST", body });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="mx-auto mt-24 max-w-sm p-6" id="register-page">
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
          type="text"
          placeholder="First Name"
          value={firstName}
          onChange={(e) => setFirstname(e.target.value)}
          required
        />
        <input
          className="rounded border p-2"
          type="text"
          placeholder="Last Name"
          value={lastName}
          onChange={(e) => setLastname(e.target.value)}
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
        {error && <p className="text-sm text-red-600" id="error">{error}</p>}
        <button type="submit" className="rounded bg-black p-2 text-white">
          Register
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-black hover:underline"
          id="link"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

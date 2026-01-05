"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { login } from "../services/auth";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await login(username, password);
      localStorage.setItem("token", data.token);
      router.push("/chat");
    } catch {
      alert("Invalid credentials");
    }
  }

  return (
    <div className="min-h-screen bg-neutral-600 flex items-center justify-center">
      <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6 text-black">Login</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full border text-black rounded px-4 py-2"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />

          <input
            type="password"
            className="w-full border text-black rounded px-4 py-2"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            Login
          </button>
        </form>

        <p className="text-center text-gray-700 mt-4">
          Don’t have an account?{" "}
          <button
            onClick={() => router.push("/")}
            className="text-blue-600 underline"
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
}

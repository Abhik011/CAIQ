"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, ShieldCheck } from "lucide-react";
import { supabase } from "../../../lib/supabase";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  const handleRegister = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      !name ||
      !companyName ||
      !email ||
      !password
    ) {
      setError(
        "Please fill all fields"
      );
      return;
    }

    if (
      password !== confirmPassword
    ) {
      setError(
        "Passwords do not match"
      );
      return;
    }

    try {
      setLoading(true);

      const { error } =
        await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
              companyName,
            },
          },
        });

      if (error) throw error;

      setSuccess(
        "Account created successfully."
      );

      setTimeout(() => {
        router.push(
          "/screens/auth/login"
        );
      }, 1500);
    } catch (err: any) {
      setError(
        err.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

        <div className="flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600">
            <ShieldCheck className="h-8 w-8 text-white" />
          </div>
        </div>

        <h1 className="mt-6 text-center text-3xl font-bold text-white">
          Create Account
        </h1>

        <form
          onSubmit={handleRegister}
          className="mt-8 space-y-5"
        >
          <input
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            placeholder="Full Name"
            className="w-full rounded-xl bg-white/5 px-4 py-3 text-white"
          />

          <input
            value={companyName}
            onChange={(e) =>
              setCompanyName(
                e.target.value
              )
            }
            placeholder="Company Name"
            className="w-full rounded-xl bg-white/5 px-4 py-3 text-white"
          />

          <input
            type="email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            placeholder="Email"
            className="w-full rounded-xl bg-white/5 px-4 py-3 text-white"
          />

          <div className="relative">
            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              placeholder="Password"
              className="w-full rounded-xl bg-white/5 px-4 py-3 text-white"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              className="absolute right-4 top-4"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          <div className="relative">
            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              value={
                confirmPassword
              }
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              placeholder="Confirm Password"
              className="w-full rounded-xl bg-white/5 px-4 py-3 text-white"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-4 top-4"
            >
              {showConfirmPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>

          {error && (
            <div className="text-red-400">
              {error}
            </div>
          )}

          {success && (
            <div className="text-green-400">
              {success}
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded-xl bg-violet-600 py-3 text-white"
          >
            {loading
              ? "Creating..."
              : "Create Account"}
          </button>
        </form>
      </div>
    </div>
  );
}
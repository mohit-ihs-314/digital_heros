
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";
import { ArrowRight, Loader2, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setSuccess(false);

    try {
      if (isSignup) {
        // CUSTOMER SIGNUP
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: name,
            },
            emailRedirectTo: `${window.location.origin}/dashboard`,
          },
        });

        if (error) throw error;

        if (data.session && data.user) {
          router.replace("/dashboard");
          router.refresh();
        } else {
          setSuccess(true);
          setMessage(
            "Account created successfully! Please check your email to confirm your registration."
          );
        }
      } else {
        // LOGIN
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (error) throw error;

        if (!data.user) {
          throw new Error("Unable to verify your account.");
        }

        // FETCH USER ROLE FROM SUPABASE
        const { data: profile, error: profileError } =
          await supabase
            .from("profiles")
            .select("role")
            .eq("id", data.user.id)
            .single();

        if (profileError) {
          await supabase.auth.signOut();

          throw new Error(
            "Unable to verify your account role. Please contact support."
          );
        }

        // ROLE-BASED REDIRECTION
        if (profile.role === "admin") {
          router.replace("/admin");
        } else {
          router.replace("/dashboard");
        }

        router.refresh();
      }
    } catch (error) {
      setSuccess(false);

      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f5f1] px-5 py-12 text-[#171717]">

      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="mb-10 text-center">
          <Link
            href="/"
            className="text-2xl font-black tracking-tight text-[#171717]"
          >
            DIGITAL<span className="text-[#e65b35]">HEROES.</span>
          </Link>

          <p className="mt-2 text-xs tracking-[0.2em] text-neutral-500">
            PRINTING BEYOND LIMITS
          </p>
        </div>

        {/* Authentication Card */}
        <div className="border border-black/10 bg-white p-8 shadow-sm sm:p-10">

          <div className="mb-7">
            <div className="mb-5 flex h-12 w-12 items-center justify-center bg-[#fff0eb] text-[#e65b35]">
              <ShieldCheck size={25} />
            </div>

            <p className="text-xs font-bold tracking-[0.18em] text-[#e65b35]">
              CUSTOMER ACCOUNT
            </p>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-[#171717]">
              {isSignup ? "Create account." : "Welcome back."}
            </h1>

            <p className="mt-3 text-sm leading-6 text-neutral-500">
              {isSignup
                ? "Join Digital Heroes and start creating professional print products."
                : "Sign in to manage your orders, saved designs and proofs."}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {isSignup && (
              <div>
                <label className="mb-2 block text-sm font-bold text-[#171717]">
                  Full name
                </label>

                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  className="w-full border border-black/15 bg-[#f9f9f7] px-4 py-3.5 text-sm text-[#171717] placeholder:text-neutral-400 outline-none transition focus:border-[#e65b35]"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-bold text-[#171717]">
                Email address
              </label>

              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full border border-black/15 bg-[#f9f9f7] px-4 py-3.5 text-sm text-[#171717] placeholder:text-neutral-400 outline-none transition focus:border-[#e65b35]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-bold text-[#171717]">
                Password
              </label>

              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                autoComplete={isSignup ? "new-password" : "current-password"}
                className="w-full border border-black/15 bg-[#f9f9f7] px-4 py-3.5 text-sm text-[#171717] placeholder:text-neutral-400 outline-none transition focus:border-[#e65b35]"
              />
            </div>

            {/* Feedback */}
            {message && (
              <div
                role="alert"
                className={`border p-4 text-sm leading-6 ${
                  success
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 bg-[#e65b35] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#171717] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Please wait...
                </>
              ) : (
                <>
                  {isSignup ? "Create account" : "Sign in"}
                  <ArrowRight size={18} />
                </>
              )}
            </button>

          </form>

          {/* Toggle */}
          <div className="mt-7 border-t border-black/10 pt-6 text-center text-sm">
            <span className="text-neutral-500">
              {isSignup
                ? "Already have an account?"
                : "New to Digital Heroes?"}
            </span>{" "}

            <button
              type="button"
              onClick={() => {
                setIsSignup(!isSignup);
                setMessage("");
                setSuccess(false);
              }}
              className="font-bold text-[#e65b35] hover:underline"
            >
              {isSignup ? "Sign in" : "Create account"}
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-7 text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-neutral-500 transition hover:text-[#e65b35]"
          >
            ← Back to Digital Heroes
          </Link>

          <p className="mt-5 text-[10px] tracking-widest text-neutral-400">
            © 2026 DIGITAL HEROES
          </p>
        </div>

      </div>
    </main>
  );
}

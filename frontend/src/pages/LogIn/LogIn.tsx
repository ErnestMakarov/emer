import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { GoArrowLeft } from "react-icons/go";
import { BiShow, BiHide } from "react-icons/bi";
import BgLine from "../../../src/assets/HomeBg-line.png";
import type { FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";

export default function LogIn() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isLoggingIn) return;

    const formData = new FormData(event.currentTarget);

    const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();

    const password = String(formData.get("password") ?? "");

    setIsLoggingIn(true);
    setLoginError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          password,
        }),
      });



      if (!response.ok) {
        const data: { message?: string | string[] } | null =
          await response.json().catch(() => null);

          const message = Array.isArray(data?.message)
            ? data.message.join(" ")
            : data?.message;

        throw new Error(
          message || 'Could not log in. Please check your credentials.'
        );
      }

      const user = await refreshUser();

      if (!user) {
        throw new Error(
          "Login succeeded, but session verification failed."
        )
      }

      navigate("/workspace/main", { replace: true })

    } catch (error) {
      setLoginError(
        error instanceof Error
          ? error.message
          : 'Could not log in. Please try again.'
      );
    } finally {
      setIsLoggingIn(false);
    }
  }

  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden bg-[#070d16] bg-radial-[at_95%_0%] from-blue-600/20 to-transparent to-65% px-5 pt-36 pb-12 sm:px-8 sm:pb-16">
      <NavLink
        to="/"
        className="absolute top-24 left-5 z-20 flex items-center gap-2 rounded text-sm text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 sm:left-8"
      >
        <GoArrowLeft aria-hidden="true" />
        Back to Home
      </NavLink>

      <div
        aria-hidden="true"
        className="hero-dots-up pointer-events-none absolute -right-20 top-24 z-0 opacity-50"
      />

      <form
        onSubmit={handleLogin}
        aria-busy={isLoggingIn}
        className="relative z-10 mx-auto flex w-full max-w-lg flex-col gap-2"
      >
        <p className="text-xs font-bold tracking-widest text-white/80 sm:text-sm">
          YOUR WORKSPACE, WAITING.
        </p>

        <h1 className="mt-2 text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
          Back to your flow.
        </h1>

        <p className="mt-2 text-gray-400">
          Pick up where you left off.
        </p>

        <label
          htmlFor="login-email"
          className="mt-8 text-sm text-gray-100"
        >
          Email
        </label>

        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="username"
          required
          maxLength={254}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-white/30 bg-blue-800/5 px-4 py-3 text-base text-white transition-colors outline-none placeholder:text-sm placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
        />

        <label
          htmlFor="login-password"
          className="mt-4 text-sm text-gray-100"
        >
          Password
        </label>

        <div className="relative">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            maxLength={128}
            placeholder="Enter your password"
            className="w-full rounded-xl border border-white/30 bg-blue-800/5 py-3 pl-4 pr-14 text-base text-white transition-colors outline-none placeholder:text-sm placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
          />

          <button
            type="button"
            onClick={() => setShowPassword(previous => !previous)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center rounded-r-xl text-xl text-white/60 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-cyan-400"
          >
            {showPassword ? (
              <BiHide aria-hidden="true" />
            ) : (
              <BiShow aria-hidden="true" />
            )}
          </button>
        </div>

        {loginError && (
          <p className="mt-4 text-sm text-red-400" role="alert">
            {loginError}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoggingIn}
          className="mt-6 min-h-12 w-full cursor-pointer rounded-xl bg-white px-5 py-3 font-bold text-black transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
        >
          {isLoggingIn ? "Logging in..." : "Log In"}
        </button>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <p className="text-gray-400">
            Don't have an account?
          </p>

          <NavLink
            to="/signup"
            className="rounded text-white underline underline-offset-4 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            Create an account
          </NavLink>
        </div>
      </form>

      <img
        src={BgLine}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute top-50 left-1/2 z-0 h-auto w-[112%] max-w-none -translate-x-1/2 select-none opacity-65"
      />

      <div
        aria-hidden="true"
        className="hero-dots-bottom pointer-events-none absolute -bottom-32 -left-64 z-0 opacity-30"
      />
    </section>
  );
}
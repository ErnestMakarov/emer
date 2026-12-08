import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { GoArrowLeft } from "react-icons/go";
import { BiShow, BiHide } from "react-icons/bi";
import BgLine from "../../../src/assets/HomeBg-line.png";
import type { FormEvent } from "react";


export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const [isRegistering, setIsRegistering] = useState(false);
  const [registerError, setRegisterError] = useState("");

  async function handleRegister(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isRegistering) return;

    const formData = new FormData(event.currentTarget);

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "")
      .trim()
      .toLowerCase();
    const password = String(formData.get("password") ?? "");

    setIsRegistering(true);
    setRegisterError("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          password 
        }),
      });
    if (!response.ok) {
      const data: { message?: string | string[] } | null =
        await response.json().catch(() => null);
      
      const message = Array.isArray(data?.message)
        ? data.message.join(" ")
        : data?.message;

      throw new Error(
        message || 'Could not create account. Please try again.'
      );
    }

    navigate("/login", { replace: true });
    } catch (error) {
      setRegisterError(
        error instanceof Error
          ? error.message
          : "Could not create account. Please try again."
      );
    } finally {
      setIsRegistering(false);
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
        onSubmit={handleRegister}
        aria-busy={isRegistering}
        className="relative z-10 mx-auto flex w-full max-w-lg flex-col gap-2"
      >
        <p className="text-xs font-bold tracking-widest text-white/80 sm:text-sm">
          A LITTLE MORE FOCUS.
        </p>

        <h1 className="mt-2 text-5xl leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl md:text-7xl">
          Make room for progress.
        </h1>

        <p className="mt-2 text-gray-400">
          Your projects start here.
        </p>

        <label
          htmlFor="signup-name"
          className="mt-8 text-sm text-gray-100"
        >
          Name
        </label>

        <input
          disabled={isRegistering}
          id="signup-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={2}
          maxLength={50}
          placeholder="Your name"
          className="w-full rounded-xl border border-white/30 bg-blue-800/5 px-4 py-3 text-base text-white transition-colors outline-none placeholder:text-sm placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
        />

        <label
          htmlFor="signup-email"
          className="mt-4 text-sm text-gray-100"
        >
          Email
        </label>

        <input
          disabled={isRegistering}
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="you@example.com"
          className="w-full rounded-xl border border-white/30 bg-blue-800/5 px-4 py-3 text-base text-white transition-colors outline-none placeholder:text-sm placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
        />

        <label
          htmlFor="signup-password"
          className="mt-4 text-sm text-gray-100"
        >
          Password
        </label>

        <div className="relative">
          <input
            disabled={isRegistering}
            id="signup-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            aria-describedby="signup-password-hint"
            required
            minLength={8}
            maxLength={128}
            placeholder="Create a password"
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

        <p
          id="signup-password-hint"
          className="text-xs text-gray-400"
        >
          At least 8 characters.
        </p>

        {registerError && (
          <p role="alert" className="mt-2 text-sm text-red-400">
            {registerError}
          </p>
        )}

        <button
          type="submit"
          disabled={isRegistering}
          className="mt-6 min-h-12 w-full cursor-pointer rounded-xl bg-white px-5 py-3 font-bold text-black transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isRegistering ? "Creating account..." : "Create Account"}
        </button>

        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <p className="text-gray-400">
            Already have an account?
          </p>

          <NavLink
            to="/login"
            className="rounded text-white underline underline-offset-4 transition-colors hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            Log in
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
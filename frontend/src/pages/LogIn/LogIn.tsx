import { NavLink } from 'react-router'
import { GoArrowLeft } from "react-icons/go";
import BgLine from '../../../src/assets/HomeBg-line.png'

export default function LogIn() {
  return (
    <section className="relative isolate overflow-hidden bg-[#070d16] bg-radial-[at_95%_0%] from-blue-600/20 to-transparent to-65% p-5 md:h-[calc(100vh-80px)] h-[calc(100vh-10px)] flex items-center ">
        <NavLink to="/" className="absolute top-20 left-5 z-1000 text-white/80 hover:underline flex items-center gap-2">
            <GoArrowLeft /> Back to Home
        </NavLink>

        <div
            aria-hidden="true"
            className="hero-dots-up pointer-events-none absolute -right-20 top-24 opacity-50"
        />

        <form className="w-lg mx-auto mt-20 flex flex-col gap-2">
            <p className="text-white text-sm font-bold tracking-widest ">YOUR WORKSPACE, WAITING</p>
            <h3 className="text-white text-7xl font-semibold">
               Back to your flow.
            </h3>
            <p className="text-gray-400">
                Pick  up where you left off.
            </p>
            <p className="text-gray-100 mt-10">Email</p>
            <input type="email"  placeholder="you@example.com" className="bg-blue-800/5 w-full px-5 py-3 rounded-xl  border border-white/50 placeholder:text-sm" />
            <p className="mt-5 text-gray-100">Password</p>
            <input type="password"  placeholder="Enter your password" className="bg-blue-800/5 w-full px-5 py-3 rounded-xl  border border-white/50 placeholder:text-sm" />
            <button type="submit" className="bg-white text-black w-full p-2 rounded-xl mt-5 hover:transform hover:scale-105 cursor-pointer font-bold">
                Log In
            </button>
            <div className="flex gap-2 items-center mt-2 text-sm">
                <p className="text-gray-400 ">
                    Don't have an account?
                </p>
                <NavLink to='/signup' className="text-white underline mt-2">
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
            className="hero-dots-bottom pointer-events-none absolute -bottom-32 -left-64 -z-10 opacity-30"
        />
    
    </section>
  )
}

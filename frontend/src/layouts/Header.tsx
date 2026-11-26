import { NavLink } from 'react-router'
import { GoArrowUpRight } from "react-icons/go";

export default function Header() {
  return (
    <header className="p-3 md:p-5 flex justify-between items-center h-20 fixed inset-x-0 top-0 z-50 backdrop-blur-lg ">
        <NavLink to='/' className="text-lg font-bold">
          <img className='w-30' src="/logo.png" alt="EMER" />
        </NavLink>
        
        <div className="flex gap-6 items-center">

          <NavLink to='/login' className="flex opacity-70 hover:transform hover:scale-105 hover:opacity-100">
            Log in
          </NavLink>
          <NavLink to='/signup' className="px-5 md:flex flex bg-white text-[#030A18] w-auto h-10 rounded-lg items-center justify-center hover:transform hover:scale-105">
            Sign up <GoArrowUpRight className="ml-2" />
          </NavLink>

        </div>
    </header>
  )
}

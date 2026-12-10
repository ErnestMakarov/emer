import { Link, Outlet } from 'react-router'

import { NavLink } from 'react-router'

import { IoHome } from "react-icons/io5";
import { IoSettingsSharp } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { FaCalendarAlt } from "react-icons/fa";

import { useAuth } from "../context/AuthContext";


export default function WorkspaceLayout() {
    const { user, isLoading } = useAuth();

    console.log("Auth user:", user);
    console.log("Auth loading:", isLoading);
  return (
    <div className='bg-linear-to-r from-[#030A18] to-[#011d42] min-h-screen text-white'>
        <header className="h-20 flex justify-between items-center backdrop-blur-3xl opacity-95 text-white px-5">
            <img src="/logo.png" alt="Logo" className='h-10' />
            <nav className='md:flex hidden gap-8 text-lg font-bold items-center'> 
                <NavLink to='/workspace/main'>Main</NavLink>
                <NavLink to="/workspace/todo">Projects</NavLink>
                <NavLink to="/workspace/settings">Settings</NavLink>
            </nav>
            <Link to="/workspace/profile" className='items-center gap-2 text-sm text-white/50 hover:text-white'>
                <CgProfile className='text-4xl'/>
            </Link>
        </header>
        <main>
            <Outlet />
        </main>
     <nav className='fixed inset-x-0 bottom-5 z-40 md:hidden'>
        <div className='flex justify-around items-center bg-black/20 backdrop-blur-3xl text-white h-18 w-[90%] mx-auto rounded-2xl border border-gray-500'>
            <NavLink to="/workspace/main" className='flex flex-col items-center gap-1'>
                <IoHome className='text-2xl' />
                <span className='text-sm'>Main</span>
            </NavLink>
            <NavLink to="/workspace/todo" className='flex flex-col items-center gap-1'>
                <FaCalendarAlt className='text-2xl' />
                <span className='text-sm'>Calendar</span>
            </NavLink>
            <NavLink to="/workspace/settings" className='flex flex-col items-center gap-1'>
                <IoSettingsSharp className='text-2xl' />
                <span className='text-sm'>Settings</span>
            </NavLink>
            <NavLink to="/workspace/profile" className='flex flex-col items-center gap-1'>
                <CgProfile className='text-2xl' />
                <span className='text-sm'>Profile</span>

            </NavLink>
        </div>
      </nav>
    </div>
  )
}

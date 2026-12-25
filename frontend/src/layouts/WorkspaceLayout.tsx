
import { Link, NavLink, Outlet } from 'react-router'

import { IoHome } from 'react-icons/io5'
import { IoSettingsSharp } from 'react-icons/io5'
import { CgProfile } from 'react-icons/cg'
import { FaCalendarAlt } from 'react-icons/fa'

import { useState, useEffect } from 'react'

import ScrollToTop from '../components/ScrollToTop'

const navItems = [
  {
    to: '/workspace/main',
    label: 'Main',
    icon: IoHome,
  },
  {
    to: '/workspace/calendar',
    label: 'Calendar',
    icon: FaCalendarAlt,
  },
  {
    to: '/workspace/settings',
    label: 'Settings',
    icon: IoSettingsSharp,
  },
]

export default function WorkspaceLayout() {
  
  const [workspaceColor, setWorkspaceColor] = useState(
    () => localStorage.getItem('workspaceColor') || '#011F4B'
  )

  useEffect(() => {
    function handleColorChange(event: Event) {
        const customEvent = event as CustomEvent<string>
        setWorkspaceColor(customEvent.detail)
    }

    window.addEventListener('workspaceColorChange', handleColorChange)

    return () => {
        window.removeEventListener('workspaceColorChange', handleColorChange)
    }
  }, [])

  return (
    <div style={{background: `linear-gradient(to right, #000000, ${workspaceColor})`}}
        className="min-h-screen text-white">

      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r border-white/10 bg-[#000000]/30 px-3 py-8 backdrop-blur-2xl lg:flex">

        <Link to="/workspace/main" className="mb-16">
          <img
            src="/logo.png"
            alt="EMER"
            className="h-10 w-auto"
          />
        </Link>

        <nav className="flex flex-col gap-3">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-4 py-3 font-semibold transition-colors ${
                  isActive
                    ? 'border-white/15 border text-white'
                    : 'text-white/55 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="text-xl" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto">
          <NavLink
            to="/workspace/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                isActive
                  ? 'border-white/40 bg-white-/10 text-white'
                  : 'border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <CgProfile className="text-3xl" />
            <span className="font-medium">Profile</span>
          </NavLink>
        </div>
      </aside>

      <main className="min-h-screen pb-28 lg:ml-64 lg:pb-0">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-4 z-50 px-4 lg:hidden">
        <div className="mx-auto flex h-16 max-w-md items-center justify-around rounded-2xl border border-white/10 bg-black/10 text-white shadow-5xl backdrop-blur-lg">

          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 transition-colors ${
                  isActive ? 'text-white' : 'text-white/50'
                }`
              }
            >
              <Icon className="text-xl" />
              <span className="text-xs">{label}</span>
            </NavLink>
          ))}

          <NavLink
            to="/workspace/profile"
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 transition-colors ${
                isActive ? 'text-white' : 'text-white/50'
              }`
            }
          >
            <CgProfile className="text-xl" />
            <span className="text-xs">Profile</span>
          </NavLink>

        </div>
      </nav>
        <ScrollToTop />
    </div>
  )
}

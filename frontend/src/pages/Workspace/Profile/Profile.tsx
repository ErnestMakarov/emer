import { Link } from 'react-router'
import { GoArrowLeft } from "react-icons/go";
import { useAuth } from '../../../context/AuthContext'
import { CgProfile } from "react-icons/cg";
import { IoIosLogOut } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import { AiOutlineExclamationCircle } from "react-icons/ai";
import { useNavigate } from 'react-router';

export default function Profile() {
  const { user, refreshUser } = useAuth()
  const navigate = useNavigate()


  async function handleLogout() {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      })

      if (!response.ok) {
        throw new Error('Failed to log out')
      }

      await refreshUser()
      navigate('/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }


  return (
    <section className="p-4 h-[calc(100vh-200px)]">
      <Link to="/workspace/main" className="flex items-center gap-2 text-sm text-white/50 hover:text-white">
        <GoArrowLeft /> Back to projects
      </Link>
      <div className="flex gap-5 w-full border-gray-500 border rounded-xl p-4 mt-5 bg-black/5 items-center">
        <CgProfile className='text-6xl border-sky-500 border rounded-4xl' />
        <div>
          <p className='text-xl font-bold'>{user?.name}</p>
          <p className='text-gray-300 text-sm'>{user?.email || 'email'}</p>
        </div>
      </div>

      <h3 className='text-lg mt-10'>Account settings</h3>
      <button onClick={handleLogout} className='flex items-center gap-5 w-full border-gray-500 border rounded-xl p-4 bg-black/30 mt-2 cursor-pointer'>
        <IoIosLogOut className='text-3xl'/>
        <div>
          <h4 className='text-left'>Log out</h4>
          <p className='text-sm text-gray-300'>Sign out from your account</p>
        </div>
      </button>

      <button className='items-center gap-5 w-full border-gray-500 border rounded-xl p-4 bg-black/30 mt-2 cursor-pointer'>
        <div className='flex gap-5 '>
          <MdDeleteOutline className='text-3xl text-red-400 mt-1'/>
          <div>
            <h4 className='text-left'>Delete account</h4>
            <p className='text-sm text-gray-300 text-left'>Permanently remove your account and all data</p>
          </div>
        </div>
        <div className=" flex w-full bg-red-500/10 border-red-500/50 border rounded-xl p-2 items-center gap-2 mt-2">
          <AiOutlineExclamationCircle className='text-red-400'/>
          <p className='text-sm text-red-400'>This action cannon be undone.</p>
        </div>
      </button>
    </section>
  )
}

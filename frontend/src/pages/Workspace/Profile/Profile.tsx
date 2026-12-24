import { Link } from 'react-router'
import { GoArrowLeft } from "react-icons/go";
import { useAuth } from '../../../context/AuthContext'
import { CgProfile } from "react-icons/cg";

export default function Profile() {
  const { user } = useAuth()


  return (
    <section className="p-4 h-[calc(100vh-200px)]">
      <Link to="/workspace/main" className="flex items-center gap-2 text-sm text-white/50 hover:text-white">
        <GoArrowLeft /> Back to projects
      </Link>
      <div className="flex gap-5 w-full border-gray-500 border rounded-xl p-4 mt-5 bg-black/5 items-center">
        <CgProfile className='text-6xl border-sky-500 border rounded-4xl' />
        <div className="">
          <p className='text-xl'>{user?.name}</p>
          <p className='text-gray-300 text-sm'>{user?.email || 'email'}</p>
        </div>
      </div>
    </section>
  )
}

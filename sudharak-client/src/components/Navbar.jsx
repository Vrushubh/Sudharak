import React from 'react'
import { assets } from '../assets/assets'
import { Link, useNavigate } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
import AdminProfile from './AdminProfile'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = React.useState(false)
    const navigate = useNavigate();

  return (
      <nav className='h-20'>
                <div className='fixed left-0 top-0 right-0 z-100 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 border-b border-gray-300 bg-white transition-all'>
                    <img onClick={()=>{navigate('/'); scrollTo(0,0)}} src={'../public/logo.png'} alt="logo" className='h-13 cursor-pointer' />

                    {/* Desktop Menu */}
                    <div className='hidden sm:flex items-center gap-4 md:gap-8 max-md:text-sm text-gray-800'>
                        <Link to='/dashboard' onClick={() => scrollTo(0, 0)}> Dashboard </Link>
                        <Link to='/reports' onClick={() => scrollTo(0, 0)}> Reports </Link>
                        <Link to='/analysis' onClick={() => scrollTo(0, 0)}> Analysis </Link>
                    </div>

                    <div className='flex items-center gap-4'>
                        <AdminProfile />
                        <MenuIcon onClick={()=> setMenuOpen(true)} className='sm:hidden'/>
                    </div>

                </div>
                {/* Mobile Menu */}
                <div className={`sm:hidden fixed inset-0 ${menuOpen ? 'w-full' : 'w-0'} overflow-hidden bg-white backdrop-blur shadow-xl rounded-lg z-200 text-sm transition-all`}>
                    <div className='flex flex-col items-center justify-center h-full text-xl font-semibold gap-6 p-4'>

                        <Link to='/' onClick={() => setMenuOpen(false)}> Home </Link>
                        <Link to='/reports' onClick={() => setMenuOpen(false)}> Reports </Link>
                        <Link to='/analytics' onClick={() => setMenuOpen(false)}> Analytics </Link>
                        <Link to='/settings' onClick={() => setMenuOpen(false)}> Settings </Link>

                        <XIcon onClick={()=>setMenuOpen(false)} className='absolute size-8 right-6 top-6 text-gray-500 hover:text-gray-700 cursor-pointer'/>
                    </div>
                </div>
            </nav>
  )
}

export default Navbar

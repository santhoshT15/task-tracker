import React, { useEffect, useRef, useState } from 'react'
import {Bell, ChevronDown} from "lucide-react"

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false)
    const dropdownRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (e) => {
            if(dropdownRef.current && !dropdownRef.current.contains(e.target)){
                setIsOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
        },[])
  return (
    <nav className='sticky top-0 bg-white/90 backdrop-blur-md shadow-md'>
        <div className='flex justify-between items-center gap-4'>
        {/* Left side - Logo */}
            <div className='flex items-center gap-2'>
                <div className='w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center'>
                    <span className='text-white text-sm font-bold'>T</span>
                </div>
                <h1 className='text-lg font-bold text-gray-800'>Task Tracker</h1>
            </div>
        {/* right-side */}
       <div className='flex justify-end items-center gap-4'>
        {/* Notification Badge */}
        <button className='relative flex items-center justify-center w-11 h-11 rounded-full border border-gray-400 hover:bg-gray-100 transition'>
            <Bell size={20} className="text-gray-700" />
            {/* Notification Badge */}
            <span className='absolute top-1.5 right-2 w-2.5 h-2.5 rounded-full bg-red-500' />
        </button>
        {/* Profile */}
        <div className='relative' ref={dropdownRef}>
            <button onClick={() => setIsOpen(!isOpen)}
             className='flex items-center gap-3 bg-white border border-gray-200 rounded-full px-3 py-2 hover:shadow-md transition'>
                <div className='hidden md:block '>
                    <h4 className='text-sm font-semibold text-gray-800'>Santhosh</h4>
                    <p className='text-xs text-gray-500'>MERN Developer</p>
                </div>
                <ChevronDown size={18} className={`text-gray-500 transition-transform ${
                    isOpen ? "rotate-180" : ""
                }`} />
            </button>
            {/* Dropdown */}
            {isOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
                    <button className='w-full text-left px-4 py-3 hover:bg-gray-100'>My Profile</button>
                    <button className='w-full text-left px-4 py-3 hover:bg-gray-100'>Settings</button>
                    <button className='w-full text-left px-4 py-3 hover:bg-gray-100'>Change Password</button>
                </div>
            )}
        </div>
       </div>
        </div>
    </nav>
  )
}

export default NavBar
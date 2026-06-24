import React, { useState } from 'react'

import { FaBars } from "react-icons/fa";
import { FaXmark } from "react-icons/fa6";

const navbar = () => {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <nav className='fixed w-full z-50 bg-dark-100/80 backdrop-blur-md py-4 px-8 border-b border-dark-400/20 shadow-lg'>
            <div className='container mx-auto flex justify-between items-center'>
                <div>
                    <a href="#" className='text-3xl font-bold text-white flex items-center gap-1'>
                        <span>Anuj</span>
                        <span className='text-purple'>Singh</span>
                        <div className='w-2 h-2 bg-purple rounded-full animate-pulse'></div>
                    </a>
                </div>
                <div className='hidden md:flex space-x-10'>
                    <a href="#home" className='relative text-white/80 transition duration-300 hover:text-purple group'>
                        <span>Home</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>

                    <a href="#about" className='relative text-white/80 transition duration-300 hover:text-purple group'>
                        <span>About</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>

                    <a href="#skills" className='relative text-white/80 transition duration-300 hover:text-purple group'>
                        <span>Skills</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>

                    <a href="#projects" className='relative text-white/80 transition duration-300 hover:text-purple group'>
                        <span>Projects</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>

                    <a href="#Work" className='relative text-white/80 transition duration-300 hover:text-purple group'>
                        <span>Experience</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>

                    <a href="#Contact" className='relative text-white/80 transition duration-300 hover:text-purple group'>
                        <span>Contact</span>
                        <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
                    </a>
                </div>

                <div className='md:hidden text-white'>
                    {
                        showMenu ? <FaXmark onClick={() => setShowMenu(false)} className='text-2xl cursor-pointer hover:text-purple transition duration-200' /> :
                            <FaBars onClick={() => setShowMenu(true)} className='text-2xl cursor-pointer hover:text-purple transition duration-200' />
                    }
                </div>
            </div>

            {/* mobile menu */}
            {
                showMenu && (
                    <div className='md:hidden mt-4 bg-dark-300/95 backdrop-blur-md rounded-lg p-6 flex flex-col space-y-4 text-center justify-center border border-dark-400/35 shadow-2xl animate-fade-in'>
                        <a onClick={() => setShowMenu(false)} href="#home" className='text-white/85 text-lg transition duration-300 hover:text-purple'>
                            Home
                        </a>

                        <a onClick={() => setShowMenu(false)} href="#about" className='text-white/85 text-lg transition duration-300 hover:text-purple'>
                            About
                        </a>

                        <a onClick={() => setShowMenu(false)} href="#skills" className='text-white/85 text-lg transition duration-300 hover:text-purple'>
                            Skills
                        </a>

                        <a onClick={() => setShowMenu(false)} href="#projects" className='text-white/85 text-lg transition duration-300 hover:text-purple'>
                            Projects
                        </a>

                        <a onClick={() => setShowMenu(false)} href="#Work" className='text-white/85 text-lg transition duration-300 hover:text-purple'>
                            Experience
                        </a>

                        <a onClick={() => setShowMenu(false)} href="#Contact" className='text-white/85 text-lg transition duration-300 hover:text-purple'>
                            Contact
                        </a>
                    </div>
                )
            }
        </nav>
    )
}

export default navbar
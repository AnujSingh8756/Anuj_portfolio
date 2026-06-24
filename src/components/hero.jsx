import React from 'react'
import { motion } from 'framer-motion';

const hero = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: true }}
            id='home'
            className='min-h-screen flex items-center pt-20 pb-16 bg-transparent'
        >
            <div className='container mx-auto px-6 flex flex-col md:flex-row items-center justify-between '>
                <div className='md:w-1/2 mb-10 md:mb-0'>
                    <h1 className='text-4xl md:text-6xl font-bold mb-4 text-white'>
                        Hi, I'm <span className='text-purple'>Anuj Singh</span>
                    </h1>
                    <h2 className='text-2xl md:text-4xl mb-6 typewriter text-purple font-semibold'>
                        Web Developer
                    </h2>
                    <p className='text-lg text-gray-300 mb-8'>
                        I create stunning web experiences with modern technologies and innovative design.
                    </p>

                    <div className='flex space-x-4'>
                        <a href="#Projects" className='px-6 py-3 bg-purple text-white rounded-lg font-medium hover:bg-purple/80 transition duration-300 shadow-lg shadow-purple/30'>View Work</a>
                        <a href="#Contact" className='px-6 py-3 border border-purple/50 text-white rounded-lg font-medium hover:bg-purple/20 transition duration-300'>Contact Me</a>
                    </div>
                </div>

                <div className='md:w-1/2 flex justify-center'>
                    <div className='relative w-64 h-64 md:w-80 md:h-80'>
                        <div className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink opacity-40 blur-2xl animate-pulse'></div>
                        <div className='relative w-full h-full rounded-full p-2 border-2 border-purple/30 backdrop-blur-md overflow-hidden'>
                            <motion.img
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity, repeatType: "mirror", ease: 'easeInOut' }}
                                className='w-full h-full rounded-full object-cover z-10'
                                src="./src/assets/me.jpg" 
                                alt="Anuj"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default hero
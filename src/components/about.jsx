import React from 'react'
import { motion } from 'framer-motion'
import { aboutInfo } from '../assets/assets'

const about = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: true }}
            id="about"
            className='py-20 bg-dark-200/40 backdrop-blur-md'
        >
            <div className='container mx-auto px-6'>

                <h2 className='text-3xl font-bold mb-4 text-center'>About <span className='text-purple'>Me</span></h2>
                <p className='text-gray-300 text-center mx-auto max-w-2xl mb-16'>Learn more about my journey and what I do</p>


                <div className='flex flex-col md:flex-row items-center gap-12 '>
                    <div className='md:w-1/2 rounded-2xl overflow-hidden shadow-xl border border-dark-400/20'>
                        <motion.img
                             initial={{ opacity: 0, scale: 0.9 }}
                             whileInView={{ opacity: 1, scale: 1 }}
                             transition={{ duration: 1 }}
                             className='w-full h-full object-cover' src="./src/assets/me.jpg" alt="Anuj" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        viewport={{ once: false, amount: 0.3 }}

                        className='md:w-1/2'>
                        <div className='rounded-2xl p-2'>
                            <h3 className='text-2xl font-semibold mb-6 text-white'>My Journey</h3>
                            <p className='text-gray-300 mb-6 leading-relaxed'>I'm a dedicated and passionate front-end developer with a knack for building modern and user-friendly web applications. My journey started with basic HTML/CSS websites and has evolved into building complex web applications with modern frameworks.</p>
                            <p className='text-gray-300 mb-6 leading-relaxed'>My approach combines clean coding practices, creative problem-solving, and a commitment to delivering exceptional results that exceed expectations. When I'm not coding, you can find me exploring new technologies, working on personal projects, or learning new things.</p>


                            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                {
                                    aboutInfo.map((data, index) => (
                                        <div key={index} className='bg-dark-300/50 backdrop-blur-md rounded-2xl p-6 border border-dark-400/20 transition-all duration-300 hover:-translate-y-2 cursor-pointer hover:border-purple/50 shadow-md'>
                                            <div className={`text-4xl mb-4 ${data.color}`}>
                                                <data.icon />

                                            </div>
                                            <h3 className='text-purple font-semibold text-xl mb-2'>
                                                {data.title}
                                            </h3>
                                            <p className='text-gray-300 text-sm'>
                                                {data.description}
                                            </p>

                                        </div>
                                    ))
                                }

                            </div>

                        </div>

                    </motion.div>
                </div>
            </div>


        </motion.div>
    )
}

export default about
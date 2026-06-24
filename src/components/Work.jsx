import { motion } from 'framer-motion'
import React from 'react'
import { workData } from '../assets/assets'

const Work = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            id='works'
            className='py-20 bg-dark-100/40 backdrop-blur-md'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold text-center mb-4'>My <span className='text-purple'>Experience</span></h2>
                <p className='text-gray-300 text-center max-w-2xl mx-auto mb-16'>Check out some of my latest Experience</p>

                <div className='max-w-3xl mx-auto'>
                    <div className='space-y-12'>
                        {
                            workData.map((work, index) => (
                                <div key={index} className="relative pl-12 before:content-[''] before:absolute before:left-0 before:top-0 before:w-[2px] before:h-full before:bg-purple cursor-pointer hover:-translate-y-2 transition-all duration-300">
                                    <div className='absolute left-[-0.5rem] top-0 w-6 h-6 rounded-full bg-purple'>

                                    </div>

                                    <div className='bg-dark-300 rounded-4xl p-6 '>
                                        <div className='flex justify-between items-start mb-2'>

                                            <h3 className='text-xl font-semibold text-white'>{work.role}</h3>
                                            <span className='text-gray-400 text-sm'>{work.duration}</span>
                                        </div>
                                        <p className='text-gray-300 mb-2'>{work.company}</p>
                                        <p className='text-gray-300 text-sm leading-relaxed'>{work.description}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                </div>
            </div>
        </motion.div >
    )
}

export default Work
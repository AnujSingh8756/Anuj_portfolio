import React from 'react'
import { motion } from 'framer-motion';
import { skills as skillsData } from '../assets/assets';

const skills = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: true }}
            id="skills"
            className='py-20 bg-dark-100/40 backdrop-blur-md'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold mb-4 text-center'>
                    My <span className='text-purple'>Skills</span>
                </h2>
                <p className='text-gray-300 text-center mx-auto max-w-2xl mb-16'>
                    A compilation of technologies and tools I work with
                </p>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
                    {skillsData.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className='bg-dark-300/50 backdrop-blur-md rounded-2xl p-6 border border-dark-400/30 transition-all duration-300 hover:-translate-y-2 hover:border-purple/50 shadow-xl'
                        >
                            <div className='flex items-center gap-4 mb-4'>
                                <div className='text-3xl text-purple bg-purple/10 p-3 rounded-xl'>
                                    <skill.icon />
                                </div>
                                <h3 className='text-white font-semibold text-xl'>
                                    {skill.title}
                                </h3>
                            </div>
                            <p className='text-gray-300 mb-6 text-sm leading-relaxed'>
                                {skill.description}
                            </p>
                            <div className='flex flex-wrap gap-2'>
                                {skill.tags.map((tag, tagIndex) => (
                                    <span
                                        key={tagIndex}
                                        className='px-3 py-1 bg-purple/15 text-purple text-xs font-medium rounded-full border border-purple/20'
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default skills;
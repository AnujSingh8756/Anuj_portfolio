import React from 'react'
import { projects } from '../assets/assets'


const projectCard = ({ title, description, image, tech, code }) => {
    return (
        <div className='bg-dark-300 rounded-2xl overflow-hidden hover:-translate-y-2 transition duration-300 cursor-pointer border border-dark-400'>
            <img src={image} alt={title} className='w-full h-60 object-cover' />
            <div className='p-6'>
                <h3 className='text-white font-semibold text-xl mb-2'>{title}</h3>
                <p className='text-gray-300 mb-6 text-sm leading-relaxed'>{description}</p>
                <div className='flex flex-wrap gap-2'>
                    {tech.map((tag, tagIndex) => (
                        <span
                            key={tagIndex}
                            className='px-3 py-1 bg-purple/15 text-purple text-xs font-medium rounded-full border border-purple/20'
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className='flex gap-2 mt-6'>
                    <a href="#" className='flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 text-white'>View Demo</a>
                    <a href={code} className='flex-1 text-center px-4 py-2 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 text-white'>Code</a>
                </div>

            </div>

        </div>
    )
}

export default projectCard
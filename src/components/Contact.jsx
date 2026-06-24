import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaArrowRight } from 'react-icons/fa6'
import { SocialLinks } from '../assets/assets'

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) {
            setStatus('error');
            return;
        }

        setStatus('submitting');

        // Simulate API request submission
        setTimeout(() => {
            setStatus('success');
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: ''
            });
        }, 1500);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.2 }}
            id='contact'
            className='py-20 bg-dark-100/40 backdrop-blur-md border-t border-dark-400/20'
        >
            <div className='container mx-auto px-6'>
                <h2 className='text-3xl font-bold text-center mb-4'>Contact <span className='text-purple'>Me</span></h2>
                <p className='text-gray-300 text-center max-w-2xl mx-auto mb-16'>Get in touch with me for any opportunities or collaborations</p>

                <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto'>
                    {/* Left Column - Intro & Social Links */}
                    <div className='lg:col-span-5 flex flex-col justify-between space-y-8'>
                        <div>
                            <h3 className='text-2xl font-bold text-white mb-4'>Let's connect!</h3>
                            <p className='text-gray-300 leading-relaxed mb-6'>
                                I'm open to freelance work, full-time positions, or just chatting about technology. Feel free to reach out via the form, email, or my social profiles.
                            </p>

                            <div className='space-y-4'>
                                <div className='flex items-center gap-3 text-gray-300'>
                                    <span className='text-xl text-purple'>📧</span>
                                    <a href='mailto:anuj4971@gmail.com' className='hover:text-purple transition duration-300 font-medium'>anuj4971@gmail.com</a>
                                </div>
                                <div className='flex items-center gap-3 text-gray-300'>
                                    <span className='text-xl text-purple'>📍</span>
                                    <span>Remote / Worldwide</span>
                                </div>
                            </div>
                        </div>

                        <div className='space-y-4'>
                            <h4 className='text-gray-400 font-semibold uppercase tracking-wider text-xs'>Connect on Social Media</h4>
                            <div className='grid grid-cols-1 gap-4'>
                                {SocialLinks.map((link, index) => {
                                    const Icon = link.icon;
                                    return (
                                        <a
                                            key={index}
                                            href={link.href}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='flex items-start gap-4 p-4 bg-dark-300/30 hover:bg-dark-300/60 border border-dark-400/40 hover:border-purple/40 rounded-2xl transition duration-300 group'
                                        >
                                            <div className='p-3 bg-purple/10 text-purple rounded-xl group-hover:bg-purple/20 transition duration-300'>
                                                <Icon className='w-5 h-5' />
                                            </div>
                                            <div>
                                                <h4 className='text-white font-medium text-lg leading-none mb-1'>{link.name}</h4>
                                                <p className='text-gray-400 text-sm leading-normal'>{link.description}</p>
                                                <span className='inline-flex items-center text-xs text-purple font-medium mt-2 group-hover:underline'>
                                                    {link.label} <FaArrowRight className='w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform' />
                                                </span>
                                            </div>
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Premium Contact Form */}
                    <div className='lg:col-span-7 bg-dark-300/40 backdrop-blur-xl border border-dark-400/60 rounded-3xl p-8 shadow-2xl relative overflow-hidden flex flex-col justify-center'>
                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.3 }}
                                className='flex flex-col items-center justify-center text-center py-12'
                            >
                                <div className='w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6 border border-green-500/25'>
                                    <span className='text-3xl font-bold'>✓</span>
                                </div>
                                <h3 className='text-2xl font-bold text-white mb-2'>Message Sent Successfully!</h3>
                                <p className='text-gray-300 max-w-sm mb-8'>
                                    Thank you for reaching out. I have received your message and will get back to you as soon as possible.
                                </p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className='px-6 py-3 bg-dark-400 hover:bg-dark-500 border border-dark-400 text-white rounded-xl font-medium transition duration-300 cursor-pointer'
                                >
                                    Send Another Message
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className='space-y-6'>
                                <div>
                                    <label htmlFor='name' className='block text-gray-300 font-medium text-sm mb-2'>Full Name *</label>
                                    <input
                                        type='text'
                                        id='name'
                                        name='name'
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder='John Doe'
                                        className='w-full bg-dark-100/40 border border-dark-400/80 focus:border-purple focus:ring-2 focus:ring-purple/20 rounded-xl px-4 py-3 text-white transition-all outline-none duration-300 placeholder:text-gray-500'
                                    />
                                </div>

                                <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                    <div>
                                        <label htmlFor='email' className='block text-gray-300 font-medium text-sm mb-2'>Email Address *</label>
                                        <input
                                            type='email'
                                            id='email'
                                            name='email'
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            placeholder='john@example.com'
                                            className='w-full bg-dark-100/40 border border-dark-400/80 focus:border-purple focus:ring-2 focus:ring-purple/20 rounded-xl px-4 py-3 text-white transition-all outline-none duration-300 placeholder:text-gray-500'
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor='subject' className='block text-gray-300 font-medium text-sm mb-2'>Subject</label>
                                        <input
                                            type='text'
                                            id='subject'
                                            name='subject'
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder='Project Inquiry'
                                            className='w-full bg-dark-100/40 border border-dark-400/80 focus:border-purple focus:ring-2 focus:ring-purple/20 rounded-xl px-4 py-3 text-white transition-all outline-none duration-300 placeholder:text-gray-500'
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor='message' className='block text-gray-300 font-medium text-sm mb-2'>Message *</label>
                                    <textarea
                                        id='message'
                                        name='message'
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        placeholder='Tell me about your project...'
                                        className='w-full bg-dark-100/40 border border-dark-400/80 focus:border-purple focus:ring-2 focus:ring-purple/20 rounded-xl px-4 py-3 text-white transition-all outline-none duration-300 placeholder:text-gray-500 h-32 resize-none'
                                    />
                                </div>

                                <button
                                    type='submit'
                                    disabled={status === 'submitting'}
                                    className='w-full py-4 bg-gradient-to-r from-purple to-pink hover:from-purple/80 hover:to-pink/80 disabled:opacity-50 text-white font-semibold rounded-xl transition duration-300 flex items-center justify-center gap-2 shadow-lg shadow-purple/20 hover:shadow-purple/40 hover:scale-[1.01] active:scale-[0.99] cursor-pointer'
                                >
                                    {status === 'submitting' ? (
                                        <>
                                            <span className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></span>
                                            <span>Sending Message...</span>
                                        </>
                                    ) : (
                                        <>
                                            <span>Send Message</span>
                                            <FaArrowRight className='w-4 h-4' />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

export default Contact
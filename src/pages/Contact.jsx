import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../data/portfolioData';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane } from 'react-icons/fa';

export const Contact = () => {
  const { personalInfo } = portfolioData;
  const formRef = useRef();
  
  // State for form validation & tracking
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  // Field change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Basic Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.user_name.trim()) newErrors.user_name = 'Name is required';
    if (!formData.user_email.trim()) {
      newErrors.user_email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.user_email)) {
      newErrors.user_email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit Handler
  const sendEmail = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setStatus({ type: '', message: '' });

    // EmailJS Credentials - placeholder keys
    // Recruiters/Users can replace these variables with actual values
    const SERVICE_ID = 'service_placeholder';
    const TEMPLATE_ID = 'template_placeholder';
    const PUBLIC_KEY = 'public_key_placeholder';

    if (SERVICE_ID === 'service_placeholder' || TEMPLATE_ID === 'template_placeholder' || PUBLIC_KEY === 'public_key_placeholder') {
      // Simulate EmailJS delivery in development mode
      setTimeout(() => {
        setLoading(false);
        setStatus({
          type: 'success',
          message: 'Message simulated successfully! Configure your EmailJS keys in Contact.jsx to send real emails.'
        });
        setFormData({ user_name: '', user_email: '', subject: '', message: '' });
      }, 1500);
      return;
    }

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then((result) => {
          setLoading(false);
          setStatus({ type: 'success', message: 'Thank you! Your message has been sent successfully.' });
          setFormData({ user_name: '', user_email: '', subject: '', message: '' });
      }, (error) => {
          setLoading(false);
          setStatus({ type: 'error', message: 'Oops! Something went wrong. Please try again later.' });
      });
  };

  return (
    <section id="contact" className="relative py-20 z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-black tracking-tight text-zinc-900 dark:text-white"
          >
            Get In <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Contact details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="p-6 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/60 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm space-y-6 flex-1 flex flex-col justify-center">
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Let's discuss something great!</h3>
                <p className="text-xs md:text-sm text-zinc-550 dark:text-zinc-400 mt-2 leading-relaxed">
                  I'm always open to discussing web development jobs, software projects, open-source collaborations, or internships. Fill out the form and I'll respond as soon as possible.
                </p>
              </div>

              {/* Info Cards */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 rounded-xl hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40 transition-colors duration-300">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Email Me</h4>
                    <a href={`mailto:${personalInfo.email}`} className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:text-blue-500 transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 rounded-xl hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40 transition-colors duration-300">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Location</h4>
                    <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 p-3 rounded-xl hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40 transition-colors duration-300">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-950/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <FaPhoneAlt />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wide">Phone Number</h4>
                    <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                      {personalInfo.phone}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="p-6 md:p-8 rounded-2xl border border-zinc-200/50 dark:border-zinc-800/60 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm shadow-lg dark:shadow-zinc-950/50">
              <form ref={formRef} onSubmit={sendEmail} className="space-y-5">
                
                {/* Name */}
                <div className="relative">
                  <label htmlFor="user_name" className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="user_name"
                    name="user_name"
                    value={formData.user_name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.user_name ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'
                    } bg-white/50 dark:bg-zinc-950/50 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-sm`}
                    placeholder="John Doe"
                  />
                  {errors.user_name && <p className="text-xxs text-red-500 mt-1">{errors.user_name}</p>}
                </div>

                {/* Email */}
                <div className="relative">
                  <label htmlFor="user_email" className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="user_email"
                    name="user_email"
                    value={formData.user_email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.user_email ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'
                    } bg-white/50 dark:bg-zinc-950/50 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-sm`}
                    placeholder="johndoe@example.com"
                  />
                  {errors.user_email && <p className="text-xxs text-red-500 mt-1">{errors.user_email}</p>}
                </div>

                {/* Subject */}
                <div className="relative">
                  <label htmlFor="subject" className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.subject ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'
                    } bg-white/50 dark:bg-zinc-950/50 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-sm`}
                    placeholder="Collaboration Opportunity / Project Inquiry"
                  />
                  {errors.subject && <p className="text-xxs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                {/* Message */}
                <div className="relative">
                  <label htmlFor="message" className="block text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-1.5">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.message ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-800'
                    } bg-white/50 dark:bg-zinc-950/50 text-zinc-800 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-sm resize-none`}
                    placeholder="Hi Lokesh, I would love to talk about..."
                  />
                  {errors.message && <p className="text-xxs text-red-500 mt-1">{errors.message}</p>}
                </div>

                {/* Status Alerts */}
                {status.message && (
                  <div
                    className={`p-3 rounded-xl text-xs font-semibold ${
                      status.type === 'success'
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100/50 dark:border-emerald-900/30'
                        : 'bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 border border-red-100/50 dark:border-red-900/30'
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full flex items-center justify-center space-x-2 py-3 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98] focus:outline-none transition-all duration-300 disabled:opacity-75 disabled:scale-100 disabled:hover:shadow-blue-500/25 cursor-pointer`}
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane className="w-3.5 h-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

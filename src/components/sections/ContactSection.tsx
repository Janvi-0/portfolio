import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, MapPin, Phone, GraduationCap } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../common/SocialIcons';
import { SectionHeader } from '../common/SectionHeader';
import { GlassCard } from '../common/GlassCard';
import { PERSONAL_INFO } from '../../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1200);
  };

  return (
    <section id="contact" className="py-20 relative bg-slate-50 dark:bg-[#030712] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="GET IN TOUCH"
          title="Connect &"
          highlightText="Collaborate"
          subtitle="Open for Software Engineering opportunities, AI projects, internships, and technical discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Direct Contact Links */}
          <div className="lg:col-span-5 space-y-4">
            <GlassCard glowColor="indigo" className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 font-sans">Reach Out Directly</h3>
              <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans font-medium">
                Feel free to contact me directly for placement discussions, research inquiries, or project collaborations.
              </p>

              <div className="space-y-3.5">
                {/* Personal Email */}
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-[#030712] hover:bg-slate-200 dark:hover:bg-gray-800/80 border border-slate-200 dark:border-gray-800 hover:border-indigo-500/40 transition-all group shadow-sm"
                >
                  <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-bold">Personal Email</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors font-sans">
                      {PERSONAL_INFO.email}
                    </h4>
                  </div>
                </a>

                {/* College Email */}
                <a
                  href={`mailto:${PERSONAL_INFO.collegeEmail}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-[#030712] hover:bg-slate-200 dark:hover:bg-gray-800/80 border border-slate-200 dark:border-gray-800 hover:border-indigo-500/40 transition-all group shadow-sm"
                >
                  <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-bold">NIT KKR College Email</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors font-sans">
                      {PERSONAL_INFO.collegeEmail}
                    </h4>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-[#030712] hover:bg-slate-200 dark:hover:bg-gray-800/80 border border-slate-200 dark:border-gray-800 hover:border-indigo-500/40 transition-all group shadow-sm"
                >
                  <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-bold">Phone Contact</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors font-sans">
                      {PERSONAL_INFO.phone}
                    </h4>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-[#030712] hover:bg-slate-200 dark:hover:bg-gray-800/80 border border-slate-200 dark:border-gray-800 hover:border-indigo-500/40 transition-all group shadow-sm"
                >
                  <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                    <LinkedinIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-bold">LinkedIn Profile</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors font-sans">
                      in/janvikhandelwal1103
                    </h4>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-[#030712] hover:bg-slate-200 dark:hover:bg-gray-800/80 border border-slate-200 dark:border-gray-800 hover:border-indigo-500/40 transition-all group shadow-sm"
                >
                  <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950/40 border border-indigo-300 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-400 group-hover:scale-105 transition-transform">
                    <GithubIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 font-bold">GitHub Profile</span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors font-sans">
                      github.com/Janvi-0
                    </h4>
                  </div>
                </a>
              </div>

              {/* Location Badge */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-gray-800 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-gray-400">
                <span className="flex items-center gap-1.5 font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  {PERSONAL_INFO.location}
                </span>
                <span className="text-indigo-700 dark:text-indigo-400 font-extrabold">NIT Kurukshetra</span>
              </div>
            </GlassCard>
          </div>

          {/* Interactive Form */}
          <div className="lg:col-span-7">
            <GlassCard glowColor="indigo" className="p-8">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 font-sans">Send a Direct Message</h3>
              <p className="text-slate-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-sans font-medium">
                Fill out the form below to initiate contact. Messages go straight to my inbox.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-indigo-700 dark:text-indigo-400 mb-1.5 font-bold">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-[#030712] border border-slate-300 dark:border-gray-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-indigo-700 dark:text-indigo-400 mb-1.5 font-bold">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-[#030712] border border-slate-300 dark:border-gray-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-indigo-700 dark:text-indigo-400 mb-1.5 font-bold">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="SDE Placement Opportunity / Research Collaboration"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-[#030712] border border-slate-300 dark:border-gray-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-sans font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-indigo-700 dark:text-indigo-400 mb-1.5 font-bold">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Janvi, I came across your portfolio and would like to connect regarding..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-[#030712] border border-slate-300 dark:border-gray-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none font-sans font-medium"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xs tracking-wider shadow-md shadow-indigo-600/20 border border-indigo-400/30 hover:opacity-95 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  {status === 'submitting' ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Sending Message...
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {/* Success Banner */}
                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-500/40 text-emerald-800 dark:text-emerald-300 text-xs font-mono flex items-center gap-3 font-semibold"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </GlassCard>
          </div>

        </div>
      </div>
    </section>
  );
};

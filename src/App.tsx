import { Play, Star, Menu, X, ArrowRight, Quote, Facebook, Instagram, Youtube } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isPlayingHero, setIsPlayingHero] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#121212] selection:bg-[#EF6455] selection:text-white pb-24 overflow-hidden font-secondary">
      
      {/* Navigation */}
      <nav 
        id="navbar"
        className={`fixed left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 transition-all duration-300 ${
          isScrolled ? 'top-2' : 'top-6'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#EF6455] flex items-center justify-center font-primary font-bold text-sm tracking-tight text-white shadow-lg">
              ABC
            </div>
            <span className="font-primary font-bold text-lg hidden sm:block tracking-tight text-white">
              Aisha Bande Calculations
            </span>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 font-secondary text-sm font-medium text-white/80">
            <a href="#" className="hover:text-[#EF6455] transition-colors">Home</a>
            <a href="#videos" className="hover:text-[#EF6455] transition-colors">Videos</a>
            <a href="#tutoring" className="hover:text-[#EF6455] transition-colors">Tutoring</a>
            <a href="#about" className="hover:text-[#EF6455] transition-colors">About</a>
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/2349028918585" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hidden sm:inline-flex items-center justify-center h-10 px-6 rounded-full bg-[#EF6455] text-white font-secondary font-semibold text-sm hover:bg-[#EF6455]/90 hover:scale-105 active:scale-95 transition-all shadow-[0_0_15px_rgba(239,100,85,0.4)]"
            >
              Book a Class
            </a>
            <button 
              className="md:hidden p-2 text-white hover:text-[#EF6455] transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="absolute top-20 left-0 right-0 p-4 bg-[#1E1E2F]/95 backdrop-blur-lg rounded-3xl border border-white/10 flex flex-col gap-4 md:hidden shadow-2xl mt-2 animate-in fade-in slide-in-from-top-4">
            <a href="#" className="px-4 py-3 text-white font-medium hover:bg-white/5 rounded-xl transition-colors">Home</a>
            <a href="#videos" className="px-4 py-3 text-white font-medium hover:bg-white/5 rounded-xl transition-colors">Videos</a>
            <a href="#tutoring" className="px-4 py-3 text-white font-medium hover:bg-white/5 rounded-xl transition-colors">Tutoring</a>
            <a href="#about" className="px-4 py-3 text-white font-medium hover:bg-white/5 rounded-xl transition-colors">About</a>
            <a 
              href="https://wa.me/2349028918585" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-2 w-full flex items-center justify-center p-4 rounded-full bg-[#EF6455] text-white font-semibold text-center hover:bg-[#EF6455]/90 transition-colors"
            >
              Book a Class
            </a>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-40 sm:pt-48 px-4 max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Headline Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          id="hero" 
          className="text-center max-w-4xl mx-auto mb-10 w-full"
        >
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white font-primary">
            Making You Love <br className="hidden sm:block" />
            <span className="font-accent italic font-normal text-[#EF6455] text-5xl sm:text-7xl md:text-[5.5rem] tracking-normal px-2">Calculations</span>
            <br className="hidden sm:block" />
             in Maths & Physics.
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto font-secondary leading-relaxed px-4">
            Personalized online STEM tutoring and video lessons designed to build your confidence.
          </p>
        </motion.div>

        {/* Social Proof Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-16 sm:mb-24 px-6 sm:px-8 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg"
        >
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-[#121212] overflow-hidden bg-[#2C2C2C]">
                <img 
                  src={`https://i.pravatar.cc/100?img=${i + 40}`} 
                  alt={`Student ${i}`} 
                  className="w-full h-full object-cover opacity-100" 
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center sm:items-start text-sm">
            <div className="flex items-center text-[#EF6455] mb-0.5">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
            </div>
            <span className="font-secondary font-medium tracking-wide text-white/90">Trusted by 500+ successful students</span>
          </div>
        </motion.div>

        {/* Hero Video Container (Liquid Glass) */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-full max-w-5xl mx-auto mb-32 relative group z-10 px-2 sm:px-0"
        >
          <div className="relative aspect-video w-full rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl p-2 sm:p-4">
            <div className="relative w-full h-full rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden bg-[#1E1E2F] border border-white/5 flex items-center justify-center">
               {!isPlayingHero ? (
                 <>
                   <img 
                      src="https://img.youtube.com/vi/QK8CAg7Ssms/maxresdefault.jpg" 
                      alt="Mathematics & Physics Overview Lesson"
                      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-700 group-hover:scale-105 cursor-pointer"
                      onClick={() => setIsPlayingHero(true)}
                   />
                   <button 
                     onClick={() => setIsPlayingHero(true)}
                     className="relative z-10 w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-[#EF6455]/90 backdrop-blur-md flex items-center justify-center text-white border border-white/20 group-hover:scale-110 group-hover:bg-[#EF6455] transition-all duration-300 shadow-xl"
                   >
                      <Play size={40} className="ml-2 sm:w-12 sm:h-12" fill="currentColor" />
                   </button>
                 </>
               ) : (
                 <iframe 
                   className="w-full h-full"
                   src="https://www.youtube.com/embed/QK8CAg7Ssms?autoplay=1"
                   title="YouTube video player" 
                   frameBorder="0" 
                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                   allowFullScreen
                 ></iframe>
               )}
            </div>
          </div>
        </motion.div>

        {/* Video Resources Section */}
        <section id="videos" className="w-full max-w-7xl mx-auto mb-20 px-2 sm:px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6 px-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-4 font-primary text-white">
                Latest <span className="font-accent italic font-normal text-[#EF6455]">Lessons</span>
              </h2>
              <p className="text-white/60 text-lg max-w-xl font-secondary">
                Short, impactful explanations of complex STEM topics to get you unstuck quickly.
              </p>
            </motion.div>
            <a href="#all-videos" className="flex items-center gap-2 text-[#EF6455] font-semibold hover:text-white transition-colors group pb-1">
              View All Videos
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { title: "Complex Chemistry Concepts Made Easy", duration: "4:20", img: "https://img.youtube.com/vi/Em2vbTwXxpw/hqdefault.jpg", embedId: "Em2vbTwXxpw" },
              { title: "Mastering Integration by Parts in Calculus", duration: "6:15", img: "https://img.youtube.com/vi/8eKw_xwaSes/hqdefault.jpg", embedId: "8eKw_xwaSes" },
              { title: "Newton's Laws of Motion Visualized", duration: "3:45", img: "https://img.youtube.com/vi/gx-QGFofwX8/hqdefault.jpg", embedId: "gx-QGFofwX8" }
            ].map((video, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                key={idx} 
                className="group rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 overflow-hidden flex flex-col hover:bg-white/15 transition-all duration-300 shadow-lg"
              >
                <div className="relative aspect-[4/3] overflow-hidden p-3 sm:p-4 pb-0">
                   <div 
                     className="w-full h-full rounded-2xl overflow-hidden relative bg-[#1E1E2F] cursor-pointer"
                     onClick={(e) => { e.preventDefault(); setPlayingVideo(idx); }}
                   >
                      {playingVideo !== idx ? (
                        <>
                          <img 
                            src={video.img} 
                            alt={video.title} 
                            className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:mix-blend-normal group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center border border-white/20 group-hover:bg-[#EF6455] group-hover:border-[#EF6455] transition-colors duration-300 shadow-lg">
                              <Play size={20} className="ml-1 text-white" fill="currentColor" />
                            </div>
                          </div>
                          <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md text-xs font-mono font-medium text-white/90 border border-white/10">
                            {video.duration}
                          </div>
                        </>
                      ) : (
                        <iframe 
                           className="w-full h-full"
                           src={`https://www.youtube.com/embed/${video.embedId}?autoplay=1`}
                           title="YouTube video player" 
                           frameBorder="0" 
                           allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                           allowFullScreen
                         ></iframe>
                      )}
                   </div>
                </div>
                <div 
                  className="p-6 sm:p-8 pt-5 sm:pt-6 cursor-pointer"
                  onClick={() => setPlayingVideo(idx)}
                >
                   <h3 className="text-lg sm:text-xl font-bold font-primary leading-tight line-clamp-2 text-white/90 group-hover:text-[#EF6455] transition-colors">
                     {video.title}
                   </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="w-full max-w-7xl mx-auto mb-20 px-2 sm:px-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[2.5rem] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl p-6 sm:p-12 overflow-hidden relative"
          >
            <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12">
              <div className="w-48 h-48 sm:w-64 sm:h-64 shrink-0 rounded-full bg-[#1E1E2F] border-2 border-white/20 overflow-hidden shadow-xl">
                 <img 
                    src="/Aisha-Bande.jpeg?q=80&w=800&auto=format&fit=crop" 
                    alt="Aisha Bande"
                    className="w-full h-full object-cover hover:mix-blend-normal transition-all duration-500"
                 />
              </div>
              <div className="flex-1 text-center md:text-left">
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-3xl md:text-5xl font-bold mb-6 font-primary text-white"
                >
                  Meet <span className="font-accent italic font-normal text-[#EF6455]">Aisha</span> Bande
                </motion.h2>
                <div className="space-y-4 font-secondary text-lg text-white/80 leading-relaxed max-w-3xl">
                  <p>
                    I'm an online tutor transitioning from traditional schools, specializing in Chemistry, Mathematics, and Physics. My passion is breaking down complex STEM concepts into simple, understandable pieces. 
                  </p>
                  <p>
                    Also known for the "ABC of STEM Education" (Aisha Bande Calculations), I believe that anyone can master science and math with the right guidance and a bit of confidence. I'm here to help you not just pass your exams, but truly understand and love these subjects.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="w-full max-w-7xl mx-auto mb-20 px-2 sm:px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-primary text-white">
              Student <span className="font-accent italic font-normal text-[#EF6455]">Success</span> Stories
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: "Sarah Jenkins",
                role: "High School Senior",
                quote: "I used to dread Chemistry, but Ms. Bande's clear explanations and calculation tricks completely changed my perspective. I finally got an A!",
                img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
              },
              {
                name: "David Okafor",
                role: "Undergraduate Student",
                quote: "The personalized attention in her tutoring sessions is unmatched. She breaks down the most terrifying calculus topics into pieces anyone can digest.",
                img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
              },
              {
                name: "Emily Wang",
                role: "A-Level Student",
                quote: "The videos are lifesavers before exams. They are quick, visually appealing, and highly effective for revising physics equations.",
                img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
              }
            ].map((testimonial, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 p-6 sm:p-8 flex flex-col gap-6 shadow-xl relative"
              >
                <div className="absolute top-6 right-6 text-white/10">
                  <Quote size={40} fill="currentColor" />
                </div>
                <p className="text-white/80 font-secondary text-lg leading-relaxed italic relative z-10">"{testimonial.quote}"</p>
                <div className="mt-auto flex items-center gap-4 pt-4 border-t border-white/10">
                  <img src={testimonial.img} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border border-white/20" />
                  <div>
                    <h4 className="font-primary font-bold text-white leading-tight">{testimonial.name}</h4>
                    <span className="font-secondary text-sm text-[#EF6455]">{testimonial.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="w-full max-w-4xl mx-auto mb-20 px-2 sm:px-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2.5rem] bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl p-6 sm:p-12 overflow-hidden"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold mb-8 font-primary text-white text-center"
            >
              Get in <span className="font-accent italic font-normal text-[#EF6455]">Touch</span>
            </motion.h2>
            <form 
              className="flex flex-col gap-6" 
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const name = formData.get('name');
                const email = formData.get('email');
                const message = formData.get('message');
                const text = `Hello Aisha, my name is ${name} (${email}).\n\n${message}`;
                window.open(`https://wa.me/2349028918585?text=${encodeURIComponent(text)}`, '_blank');
              }}
            >
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-white/80 font-medium ml-2">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  placeholder="Your Name" 
                  className="bg-[#1E1E2F]/50 border border-white/10 text-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#EF6455]/50 focus:border-[#EF6455]/50 transition-all placeholder:text-white/30"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-white/80 font-medium ml-2">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  placeholder="your.email@example.com" 
                  className="bg-[#1E1E2F]/50 border border-white/10 text-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#EF6455]/50 focus:border-[#EF6455]/50 transition-all placeholder:text-white/30"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-white/80 font-medium ml-2">Message</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows={4}
                  placeholder="How can I help you?" 
                  className="bg-[#1E1E2F]/50 border border-white/10 text-white rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-[#EF6455]/50 focus:border-[#EF6455]/50 transition-all placeholder:text-white/30 resize-none"
                  required
                ></textarea>
              </div>
              <button 
                type="submit"
                className="mt-2 w-full flex items-center justify-center py-4 rounded-full bg-[#EF6455] text-white font-secondary font-semibold text-lg hover:bg-[#EF6455]/90 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(239,100,85,0.4)]"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </section>

        {/* Footer / Socials */}
        <footer className="w-full max-w-7xl mx-auto mb-10 px-4 text-center">
          <div className="flex justify-center items-center gap-6 mb-6">
            <a href="https://www.facebook.com/profile.php?id=61552103410706" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-[#EF6455] hover:text-white hover:border-[#EF6455] transition-all duration-300 shadow-lg hover:-translate-y-1">
              <Facebook size={20} />
            </a>
            <a href="https://www.instagram.com/aishabande_calculations?igsh=b2lranp1ZzN6bzd6" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-[#EF6455] hover:text-white hover:border-[#EF6455] transition-all duration-300 shadow-lg hover:-translate-y-1">
              <Instagram size={20} />
            </a>
            <a href="https://youtu.be/QK8CAg7Ssms?si=iRD5Pm7wA5Q4lPjq" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-[#EF6455] hover:text-white hover:border-[#EF6455] transition-all duration-300 shadow-lg hover:-translate-y-1">
              <Youtube size={20} />
            </a>
            <a href="https://www.tiktok.com/@aishabandecalculations" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:bg-[#EF6455] hover:text-white hover:border-[#EF6455] transition-all duration-300 shadow-lg hover:-translate-y-1">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 15.66a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.11z"/>
              </svg>
            </a>
          </div>
          <p className="text-white/40 font-secondary text-sm">© {new Date().getFullYear()} Aisha Bande Calculations. All rights reserved.</p>
        </footer>

      </main>

      {/* Floating Action Button (WhatsApp) */}
      <a 
        href="https://wa.me/2349028918585" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-50 w-16 h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.3)] hover:scale-110 active:scale-95 transition-all duration-300 hover:shadow-[0_12px_40px_rgba(37,211,102,0.5)] border-2 border-white/10 backdrop-blur-md"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-9 h-9">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>

    </div>
  );
}

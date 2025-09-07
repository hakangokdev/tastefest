'use client';

import { useState } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Contact form submitted:', formData);
      alert('Thank you for your message! We will get back to you within 24 hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#111714] text-white min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 px-4 py-10 md:px-10 pt-24 pb-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12 fade-in">
            <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight tracking-tighter mb-4">
              Get in Touch
            </h1>
            <p className="text-[#9eb7a8] text-lg font-normal leading-relaxed max-w-2xl mx-auto">
              We&apos;d love to hear from you! Whether you have questions about our events, want to become a sponsor, 
              or just want to say hello, please reach out using the form below.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="bg-[#18201b] rounded-2xl p-6 sm:p-8 border border-[#29382f]/50 scale-on-hover">
              <div className="mb-6">
                <h2 className="text-white text-2xl font-bold mb-2">Send us a Message</h2>
                <p className="text-[#9eb7a8] text-sm">
                  Fill out the form below and we&apos;ll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Name</label>
                  <input 
                    className={`glow-on-hover w-full rounded-xl border-2 bg-[#29382f] p-3 text-sm text-white placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 ${
                      errors.name ? 'border-red-500' : 'border-transparent'
                    }`}
                    placeholder="Your Name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                  {errors.name && (
                    <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {errors.name}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email</label>
                  <input 
                    className={`glow-on-hover w-full rounded-xl border-2 bg-[#29382f] p-3 text-sm text-white placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 ${
                      errors.email ? 'border-red-500' : 'border-transparent'
                    }`}
                    placeholder="Your Email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  {errors.email && (
                    <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {errors.email}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Subject</label>
                  <input 
                    className={`glow-on-hover w-full rounded-xl border-2 bg-[#29382f] p-3 text-sm text-white placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 ${
                      errors.subject ? 'border-red-500' : 'border-transparent'
                    }`}
                    placeholder="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                  {errors.subject && (
                    <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {errors.subject}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Message</label>
                  <textarea 
                    className={`glow-on-hover min-h-32 w-full rounded-xl border-2 bg-[#29382f] p-3 text-sm text-white placeholder:text-[#9eb7a8] transition-all duration-300 focus:border-[#36e27b] focus:ring-0 resize-none ${
                      errors.message ? 'border-red-500' : 'border-transparent'
                    }`}
                    placeholder="Your Message (minimum 10 characters)"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                  ></textarea>
                  {errors.message && (
                    <div className="flex items-center gap-1 mt-1 text-red-400 text-xs">
                      <span className="material-symbols-outlined text-sm">error</span>
                      {errors.message}
                    </div>
                  )}
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className={`pulse-glow flex items-center justify-center gap-2 rounded-full h-11 px-6 bg-[#36e27b] text-[#111714] text-sm font-bold transition-all duration-300 hover:scale-105 ${
                    isLoading ? 'opacity-80 cursor-not-allowed' : 'hover:bg-opacity-90'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-[#111714] border-t-transparent rounded-full animate-spin"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-lg">send</span>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Contact Info and Map */}
            <div className="space-y-6">
              <div className="bg-[#18201b] rounded-2xl p-6 border border-[#29382f]/50">
                <h2 className="text-white text-2xl font-bold mb-4">Visit Us</h2>
                <div className="aspect-video w-full overflow-hidden rounded-xl mb-4">
                  <div 
                    className="h-full w-full bg-cover bg-center bg-no-repeat transition-transform duration-300 hover:scale-105"
                    style={{
                      backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9MDB5bwmcVyxwntII6aUpsXjWEX4UJzEplm3LYCtalWUyrOqqw353CtYNhiaJiU_Mnk6Yovov9pz5aUWCzWyVEKUfiQ1E1Sloy214MbT4uL-5b19fkfhHOv_Niro6l9gIIpbGMgS7Q6hlwF9AF7oyxyg_u-EXVQFB5QXrrGorQoTAzulIUZ49urEecq_HlV4QkqB6qpjh4ZZkH2ozyjYIj5RAGStaCM14-eHCo9IH5begYvu8o6-CTsjAn0dYO_3DxZ9OBkso3Wc")'
                    }}
                  ></div>
                </div>
                <p className="text-[#9eb7a8] text-sm">
                  Click on the map to get directions to our main office.
                </p>
              </div>

              <div className="bg-[#18201b] rounded-2xl p-6 border border-[#29382f]/50">
                <h2 className="text-white text-2xl font-bold mb-4">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#36e27b]/20">
                      <span className="material-symbols-outlined text-[#36e27b]">location_on</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Address</h3>
                      <p className="text-[#9eb7a8] text-sm">123 Main Street, San Francisco, CA 94105</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#36e27b]/20">
                      <span className="material-symbols-outlined text-[#36e27b]">call</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Phone</h3>
                      <p className="text-[#9eb7a8] text-sm">(415) 555-1212</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#36e27b]/20">
                      <span className="material-symbols-outlined text-[#36e27b]">mail</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Email</h3>
                      <p className="text-[#9eb7a8] text-sm">info@tastefest.com</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#36e27b]/20">
                      <span className="material-symbols-outlined text-[#36e27b]">schedule</span>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm">Office Hours</h3>
                      <p className="text-[#9eb7a8] text-sm">Mon-Fri: 9:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#18201b] rounded-2xl p-6 border border-[#29382f]/50">
                <h2 className="text-white text-2xl font-bold mb-4">Quick Links</h2>
                <div className="grid grid-cols-2 gap-3">
                  <a href="/events" className="flex items-center gap-2 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors group">
                    <span className="material-symbols-outlined text-[#36e27b] group-hover:scale-110 transition-transform">event</span>
                    <span className="text-white text-sm font-medium">Events</span>
                  </a>
                  <a href="/tickets" className="flex items-center gap-2 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors group">
                    <span className="material-symbols-outlined text-[#36e27b] group-hover:scale-110 transition-transform">confirmation_number</span>
                    <span className="text-white text-sm font-medium">Tickets</span>
                  </a>
                  <a href="/chefs" className="flex items-center gap-2 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors group">
                    <span className="material-symbols-outlined text-[#36e27b] group-hover:scale-110 transition-transform">restaurant_menu</span>
                    <span className="text-white text-sm font-medium">Chefs</span>
                  </a>
                  <a href="/faq" className="flex items-center gap-2 p-3 rounded-lg bg-[#29382f]/30 hover:bg-[#29382f]/50 transition-colors group">
                    <span className="material-symbols-outlined text-[#36e27b] group-hover:scale-110 transition-transform">help</span>
                    <span className="text-white text-sm font-medium">FAQ</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Music } from 'lucide-react';
import Button from '../components/ui/Button';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
    formType: 'contact'
  });
  
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRadioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, formType: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send the form data to your backend or email service
    console.log(formData);
    setSubmitted(true);
    
    // Reset form after submission
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: '',
        formType: 'contact'
      });
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-black overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get In <span className="text-purple-500">Touch</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Have questions, feedback, or want to submit your demo? We'd love to hear from you.
            </p>
          </div>
        </div>
        <div className="absolute right-0 top-0 w-full h-full opacity-20">
          <div className="absolute right-[-10%] top-[10%] w-[600px] h-[600px] rounded-full bg-purple-700 blur-[120px]"></div>
          <div className="absolute right-[20%] bottom-[-10%] w-[500px] h-[500px] rounded-full bg-blue-700 blur-[120px]"></div>
        </div>
      </section>

      {/* Contact Forms Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="bg-gray-900 rounded-lg p-8 h-full">
                <h2 className="text-2xl font-bold text-white mb-6">
                  Contact <span className="text-purple-500">Information</span>
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <Mail className="h-6 w-6 text-purple-500" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-white font-medium">Email Us</h3>
                      <p className="text-gray-400 mt-1">info@jsjmusic.com</p>
                      <p className="text-gray-400">demos@jsjmusic.com (for submissions)</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <Phone className="h-6 w-6 text-purple-500" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-white font-medium">Call Us</h3>
                      <p className="text-gray-400 mt-1">+1 (323) 555-0192</p>
                      <p className="text-gray-400 text-sm">Monday-Friday, 9AM-6PM PST</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1">
                      <MapPin className="h-6 w-6 text-purple-500" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-white font-medium">Visit Us</h3>
                      <p className="text-gray-400 mt-1">
                        JSJ Music Studios<br />
                        123 Melody Lane, Suite 305<br />
                        Los Angeles, CA 90028<br />
                        United States
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12">
                  <h3 className="text-white font-medium mb-4">Follow Us</h3>
                  <div className="flex space-x-4">
                    <SocialIcon href="https://instagram.com" label="Instagram" />
                    <SocialIcon href="https://twitter.com" label="Twitter" />
                    <SocialIcon href="https://facebook.com" label="Facebook" />
                    <SocialIcon href="https://youtube.com" label="YouTube" />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-gray-900 rounded-lg p-8">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Send Us a <span className="text-purple-500">Message</span>
                  </h2>
                  <p className="text-gray-400">Please select the type of inquiry below:</p>
                  
                  <div className="mt-4 flex flex-wrap gap-4">
                    <label className="inline-flex items-center bg-gray-800 rounded-full px-4 py-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="formType" 
                        value="contact" 
                        checked={formData.formType === 'contact'} 
                        onChange={handleRadioChange}
                        className="form-radio text-purple-500 h-4 w-4"
                      />
                      <span className="ml-2 text-gray-300">General Contact</span>
                    </label>
                    
                    <label className="inline-flex items-center bg-gray-800 rounded-full px-4 py-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="formType" 
                        value="demo" 
                        checked={formData.formType === 'demo'} 
                        onChange={handleRadioChange}
                        className="form-radio text-purple-500 h-4 w-4"
                      />
                      <span className="ml-2 text-gray-300">Submit Demo</span>
                    </label>
                    
                    <label className="inline-flex items-center bg-gray-800 rounded-full px-4 py-2 cursor-pointer">
                      <input 
                        type="radio" 
                        name="formType" 
                        value="business" 
                        checked={formData.formType === 'business'} 
                        onChange={handleRadioChange}
                        className="form-radio text-purple-500 h-4 w-4"
                      />
                      <span className="ml-2 text-gray-300">Business Inquiry</span>
                    </label>
                  </div>
                </div>
                
                {submitted ? (
                  <div className="bg-green-900/30 border border-green-700 rounded-lg p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-700 text-white mb-4">
                      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Thank You!</h3>
                    <p className="text-gray-300">
                      Your message has been received. We'll get back to you as soon as possible.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-gray-300 mb-2">Your Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                          placeholder="John Doe"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-gray-300 mb-2">Your Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="block text-gray-300 mb-2">Subject</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Artist Submission">Artist Submission</option>
                        <option value="Business Proposal">Business Proposal</option>
                        <option value="Press Inquiry">Press Inquiry</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    
                    {formData.formType === 'demo' && (
                      <div>
                        <label className="block text-gray-300 mb-2">Demo Information</label>
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                          <p className="text-sm text-gray-400 mb-4">
                            Please include links to your music (SoundCloud, Bandcamp, etc.) in your message below, along with any relevant information about your work.
                          </p>
                          <div className="flex items-center">
                            <Music className="h-5 w-5 text-purple-500 mr-2" />
                            <span className="text-gray-300 text-sm">We accept all genres and are always looking for innovative sounds.</span>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div>
                      <label htmlFor="message" className="block text-gray-300 mb-2">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                        placeholder="Your message here..."
                      ></textarea>
                    </div>
                    
                    <div>
                      <Button type="submit" size="large" icon={<Send size={16} />}>
                        Send Message
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Our <span className="text-purple-500">Location</span>
          </h2>
          
          <div className="rounded-lg overflow-hidden h-[400px] w-full relative">
            {/* This would be a real map in production */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-blue-900/50 flex items-center justify-center">
              <p className="text-white text-lg">Interactive map would be displayed here</p>
            </div>
            <img 
              src="https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg" 
              alt="Map location" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-12 text-center">
            Frequently Asked <span className="text-purple-500">Questions</span>
          </h2>
          
          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const SocialIcon = ({ href, label }: { href: string; label: string }) => {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white transition-all duration-300"
      aria-label={label}
    >
      <span className="sr-only">{label}</span>
      {label === 'Instagram' && <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>}
      {label === 'Twitter' && <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg>}
      {label === 'Facebook' && <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>}
      {label === 'YouTube' && <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>}
    </a>
  );
};

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="mb-4 border-b border-gray-800 pb-4">
      <button 
        className="flex justify-between items-center w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-medium text-white">{question}</h3>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
          <svg className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div className={`mt-2 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="text-gray-400">{answer}</p>
      </div>
    </div>
  );
};

const faqs = [
  {
    question: "How can I submit my music to JSJ Music?",
    answer: "You can submit your music by using our contact form and selecting 'Submit Demo' as the inquiry type. Please include links to your music (SoundCloud, Bandcamp, etc.) and tell us a bit about yourself and your musical style."
  },
  {
    question: "What genres does JSJ Music represent?",
    answer: "We represent a wide range of genres, with a focus on electronic, ambient, indie, and experimental music. However, we're always open to unique sounds that push boundaries, regardless of genre."
  },
  {
    question: "How long does it take to hear back after submitting a demo?",
    answer: "We review all submissions carefully, which typically takes 2-4 weeks. Due to the volume of submissions, we may only respond to artists we're interested in working with at this time."
  },
  {
    question: "Does JSJ Music offer distribution services?",
    answer: "Yes, we provide digital distribution services to all major platforms including Spotify, Apple Music, Amazon Music, and more. Physical distribution options are also available for select releases."
  },
  {
    question: "What promotional support do you offer to artists?",
    answer: "We offer comprehensive promotional support including digital marketing, press outreach, playlist pitching, social media promotion, and opportunities for features on our website and social channels."
  }
];

export default ContactPage;
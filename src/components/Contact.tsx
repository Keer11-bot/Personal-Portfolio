import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Linkedin, Github, Instagram } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-teal-600" />,
      title: "Email",
      details: "dmkeerthan@gmail.com",
      link: "mailto:dmkeerthan@gmail.com"
    },
    {
      icon: <Phone className="w-6 h-6 text-teal-600" />,
      title: "Phone",
      details: "+91 74110 51131",
      link: "tel:+917411051131"
    },
    {
      icon: <MapPin className="w-6 h-6 text-teal-600" />,
      title: "Location",
      details: "Hyderabad, Telangana, India",
      link: "#"
    }
  ];

  const socialLinks = [
    {
      icon: <Linkedin className="w-6 h-6" />,
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/keerthan-d-m-a2a636313/",
      color: "hover:bg-blue-600"
    },
    {
      icon: <Github className="w-6 h-6" />,
      name: "GitHub",
      url: "https://github.com/Keer11-bot",
      color: "hover:bg-gray-800"
    },
    {
      icon: <Instagram className="w-6 h-6" />,
      name: "Instagram",
      url: "https://www.instagram.com/keerthan_d_m/?next=%2F",
      color: "hover:bg-pink-500"
    }
  ];

  return (
  <section id="contact" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <AnimatedSection animation="fade-in-section">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Get In <span className="text-teal-600">Touch</span>
          </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-500 to-blue-500 mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
            I'm always interested in new opportunities and collaborations. Let's discuss how we can work together!
          </p>
          </div>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <AnimatedSection animation="slide-in-left">
            <div className="space-y-8">
            <div>
                <h3 className="font-display text-2xl font-bold text-gray-800 mb-6">Let's Connect</h3>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed font-medium">
                Whether you have a project in mind, want to collaborate, or just want to say hello, 
                I'd love to hear from you. Feel free to reach out through any of the channels below.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a 
                  key={index}
                  href={info.link}
                    className={`card-hover flex items-center p-4 bg-gray-50 rounded-xl hover:bg-teal-50 hover:shadow-md group animate-delay-${(index + 1) * 100}`}
                >
                    <div className="bg-white p-3 rounded-full shadow-md mr-4 group-hover:bg-teal-500 transition-all duration-500">
                      {React.cloneElement(info.icon, { 
                        className: "w-6 h-6 text-teal-600 group-hover:text-white transition-colors duration-500" 
                    })}
                  </div>
                  <div>
                      <h4 className="font-display font-semibold text-gray-800 group-hover:text-teal-700 transition-colors">
                      {info.title}
                    </h4>
                      <p className="text-gray-600 font-medium">{info.details}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Links */}
            <div>
                <h4 className="font-display text-xl font-bold text-gray-800 mb-6">Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                      className={`btn-smooth bg-gray-100 p-3 rounded-full text-gray-600 hover:text-white transform hover:scale-110 ${social.color} animate-delay-${(index + 1) * 100}`}
                    title={social.name}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection animation="slide-in-right">
            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <h3 className="font-display text-2xl font-bold text-gray-800 mb-6">Send Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-300 font-medium"
                    placeholder="e.g., Keerthan"
                  />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-300 font-medium"
                    placeholder="e.g., dmkeerthan@gmail.com"
                  />
                </div>
              </div>
              
              <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-300 font-medium"
                  placeholder="e.g., Project Collaboration"
                />
              </div>
              
              <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-all duration-300 resize-none font-medium"
                  placeholder="Tell me about your project or just say hello!"
                ></textarea>
              </div>
              
              <button
                type="submit"
                  className="btn-smooth w-full bg-gradient-to-r from-teal-500 to-teal-600 text-white py-4 px-8 rounded-lg font-semibold text-lg hover:from-teal-600 hover:to-teal-700 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 animate-glow"
              >
                <Send className="w-5 h-5" />
                Send Message
              </button>
            </form>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default Contact;
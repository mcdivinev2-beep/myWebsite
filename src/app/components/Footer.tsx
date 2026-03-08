import { Facebook, Instagram, Twitter, Mail, Heart, Phone, MapPin, Send, Youtube, Linkedin } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const contactInfo = [
    { icon: Mail, text: 'princess.canoy@email.com' },
    { icon: Phone, text: '+63 XXX XXX XXXX' },
    { icon: MapPin, text: 'Pagadian City, Philippines' },
  ];

  const socialLinks = [
    { icon: Facebook, label: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: Instagram, label: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: Twitter, label: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: Youtube, label: 'YouTube', color: 'hover:bg-red-600' },
    { icon: Linkedin, label: 'LinkedIn', color: 'hover:bg-blue-700' },
    { icon: Mail, label: 'Email', color: 'hover:bg-green-600' },
  ];

  return (
    <footer className="mt-auto bg-[#023E8A] text-white shadow-2xl z-40">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About Section */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5 text-red-400 fill-current" />
              Princess Magda
            </h3>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Documenting my educational journey at Holy Child's Academy, sharing experiences, challenges, and achievements.
            </p>
            <div className="flex items-center gap-2 text-white/70 text-xs">
              <MapPin className="w-4 h-4" />
              <span>Pagadian City, Philippines</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => scrollToSection('home')}
                className="text-left text-white/80 hover:text-[#4CB5F5] transition-colors duration-300 text-sm"
              >
                → Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-white/80 hover:text-[#4CB5F5] transition-colors duration-300 text-sm"
              >
                → About Me
              </button>
              <button
                onClick={() => scrollToSection('school')}
                className="text-left text-white/80 hover:text-[#4CB5F5] transition-colors duration-300 text-sm"
              >
                → My School
              </button>
              <button
                onClick={() => scrollToSection('journey')}
                className="text-left text-white/80 hover:text-[#4CB5F5] transition-colors duration-300 text-sm"
              >
                → Educational Journey
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold mb-4">Get in Touch</h3>
            <div className="flex flex-col gap-3">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <div key={index} className="flex items-center gap-2 text-white/80 text-sm">
                    <Icon className="w-4 h-4 text-[#4CB5F5]" />
                    <span>{contact.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Newsletter CTA */}
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold mb-4">Stay Updated</h3>
            <p className="text-white/80 text-sm mb-4">
              Subscribe to get the latest updates from my educational journey!
            </p>
            <button
              onClick={() => {
                const newsletter = document.querySelector('#about');
                newsletter?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-2 bg-[#0077B6] hover:bg-[#4CB5F5] px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105 text-sm"
            >
              <Send className="w-4 h-4" />
              Subscribe Now
            </button>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="border-t border-white/20 pt-6 mb-6">
          <h3 className="text-center text-lg font-bold mb-4">Connect With Me</h3>
          <div className="flex items-center justify-center flex-wrap gap-3">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href="#"
                  className={`p-3 bg-white/10 rounded-full ${social.color} transition-all duration-300 transform hover:scale-110 group`}
                  aria-label={social.label}
                  title={social.label}
                >
                  <Icon className="w-5 h-5 group-hover:animate-bounce" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center justify-center gap-2 text-sm">
            <p className="flex items-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-400 fill-current animate-pulse" /> by Princess Magda R. Canoy
            </p>
          </div>
          <div className="text-center text-sm text-white/70">
            <p>© {new Date().getFullYear()} Princess Magda's Journey. All rights reserved.</p>
          </div>
          <div className="flex gap-4 text-xs text-white/60">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>

        {/* Motto */}
        <div className="mt-6 text-center">
          <p className="text-[#4CB5F5] font-semibold italic text-sm">
            "Learn, Grow, Inspire" ✨
          </p>
        </div>
      </div>
    </footer>
  );
}

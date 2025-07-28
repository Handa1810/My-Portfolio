import React from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Instagram,
  Download,
  ArrowRight,
} from 'lucide-react';

interface HeroProps {
  scrollToSection: (section: string) => void;
}

const Hero: React.FC<HeroProps> = ({ scrollToSection }) => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/Handa1810', label: 'GitHub' },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/yashhanda18/',
      label: 'LinkedIn',
    },
    { icon: Mail, href: 'mailto:hyash2455@gmail.com', label: 'Email' },
    {
      icon: Instagram,
      href: 'https://instagram.com/yaaaaasshhh',
      label: 'Instagram',
    },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-4 sm:px-6"
    >
      <div className="text-center relative z-10 max-w-4xl mx-auto">
        {/* Profile Image */}
        <div className="mb-6 sm:mb-8">
          <div className="relative inline-block">
            <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden border-4 border-gray-700 hover:border-blue-500 transition-all duration-300 shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105">
              <img
                src="/YashHanda.jpg"
                alt="Yash Handa - Profile Photo"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border-2 border-blue-500/30 animate-pulse"></div>
          </div>
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-light text-white mb-4 sm:mb-6 tracking-wide">
          Yash Handa
        </h1>

        {/* Subtitle */}
        <p className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-8 sm:mb-12 font-light px-4">
          Aspiring Software Developer & Data Scientist
        </p>

        {/* Social Links */}
        <div className="flex justify-center space-x-4 sm:space-x-6 mb-8 sm:mb-12">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gray-900/50 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 hover:bg-blue-500/20 transition-all duration-300 hover:scale-110"
              aria-label={social.label}
            >
              <social.icon size={18} className="sm:w-5 sm:h-5" />
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4 max-w-md sm:max-w-none mx-auto">
          <a
            href="https://drive.google.com/file/d/1cAi0I2iFwabq9niZ94p_7FGHlr3-Den3/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center space-x-3 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-2xl text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25 w-full sm:w-auto whitespace-nowrap"
          >
            <Download size={18} className="group-hover:animate-bounce" />
            <span>Download Resume</span>
          </a>
          <button
            onClick={() => scrollToSection('projects')}
            className="group flex items-center justify-center space-x-3 px-6 sm:px-8 py-3 sm:py-4 border border-gray-600 hover:border-blue-500 rounded-2xl text-gray-300 hover:text-white hover:bg-blue-500/10 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm w-full sm:w-auto whitespace-nowrap"
          >
            <span>See My Projects</span>
            <ArrowRight
              size={18}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;

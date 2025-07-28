import React, { useState } from 'react';
import {
  Award,
  Calendar,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code,
  Brain,
  BookOpen,
} from 'lucide-react';

const Certificates: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const certificates = [
    {
      title: 'Fundamentals of Deep Learning',
      issuer: 'NVIDIA',
      date: 'March 2025',
      description:
        'Gained hands-on skills in building, training, and deploying deep neural networks using NVIDIA GPUs.',
      color: 'from-orange-500 to-red-500',
      icon: '🧠',
      link: 'https://drive.google.com/file/d/173b9zcNuQWPRrYxrtgtG21Yto7IAfyfg/view?usp=drive_link',
    },
    {
      title: 'AI Fundamentals with IBM SkillsBuild',
      issuer: 'Cisco Networking Academy',
      date: 'July 2025',
      description:
        'Learned key AI concepts including supervised learning, model evaluation, and AI applications in industry.',
      color: 'from-green-500 to-emerald-600',
      icon: '🤖',
      link: 'https://www.credly.com/badges/52d883d6-2450-4fb0-a9fb-d5984eff655f/public_url',
    },
    {
      title: 'Python (Basic)',
      issuer: 'HackerRank',
      date: 'October 2024',
      description:
        'Demonstrated basic programming proficiency in Python, including control flow, functions, and data structures.',
      color: 'from-purple-500 to-purple-700',
      icon: '🐍',
      link: 'https://drive.google.com/file/d/15qTE2jOisCCupeLjTmo5_mIsrTTqmrI-/view?usp=drive_link',
    },
    {
      title: 'Data Analytics Essentials',
      issuer: 'Cisco Networking Academy',
      date: 'July 2025',
      description:
        'Explored data lifecycle, statistical analysis, and visualizations using tools like Excel and Python.',
      color: 'from-pink-500 to-fuchsia-600',
      icon: '📊',
      link: 'https://www.credly.com/badges/18a7d167-3d3c-4070-b6e3-337aa440ddfe',
    },
    {
      title: 'Foundation Level in Programming and Data Science',
      issuer: 'Indian Institute of Technology, Madras',
      date: 'May 2024',
      description:
        'Completed foundational coursework in Python programming, discrete mathematics, and statistics.',
      color: 'from-blue-500 to-cyan-600',
      icon: '📘',
      link: 'https://drive.google.com/file/d/1dKv_JA_tuLuN2zsrehyV7OQbqu-19OyS/view?usp=sharing',
    },
    {
      title: 'Python for Data Science',
      issuer: 'Indian Institute of Technology, Madras',
      date: 'February 2024',
      description:
        'Elite Silver Certificate with 82%. Learned Python libraries like Pandas, Matplotlib, and NumPy for data analysis.',
      color: 'from-yellow-500 to-orange-500',
      icon: '📈',
      link: 'https://drive.google.com/file/d/1zz4b-fAR6YJ_Tf3uuM_vjjFSEQ1CKJ8Q/view?usp=drive_link',
    },
    {
      title: 'Cloud Computing',
      issuer: 'Indian Institute of Technology, Kharagpur',
      date: 'October 2024',
      description:
        'Elite Gold Certificate with 90%. Covered virtualization, cloud models (IaaS, PaaS, SaaS), and distributed storage.',
      color: 'from-indigo-500 to-blue-700',
      icon: '☁️',
      link: 'https://drive.google.com/file/d/1VVciFi4sF4Zv3rQ10RNpgGNJZObHhGjV/view?usp=drive_link',
    },
    {
      title: 'More Certifications and Achievements on my LinkedIn',
      description:
        'View additional certifications, achievements, and ongoing learning on my LinkedIn profile.',
      color: 'from-gray-600 to-gray-800',
      icon: '🔗',
      link: 'https://www.linkedin.com/in/yashhanda18/',
    },
  ];

  const nextCertificate = () => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  const prevCertificate = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + certificates.length) % certificates.length
    );
  };

  return (
    <section className="py-16 sm:py-20 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-6 overflow-hidden">
        <svg
          className="absolute top-0 left-0 w-full h-full"
          viewBox="0 0 1200 60"
          preserveAspectRatio="none"
        >
          <path
            d="M0,30 Q150,10 300,30 T600,30 T900,30 T1200,30 L1200,0 L0,0 Z"
            fill="white"
            className="animate-pulse"
          >
            <animate
              attributeName="d"
              values="
                M0,30 Q150,10 300,30 T600,30 T900,30 T1200,30 L1200,0 L0,0 Z;
                M0,30 Q150,50 300,30 T600,30 T900,30 T1200,30 L1200,0 L0,0 Z;
                M0,30 Q150,10 300,30 T600,30 T900,30 T1200,30 L1200,0 L0,0 Z"
              dur="4s"
              repeatCount="indefinite"
            />
          </path>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto relative z-10 pt-8">
          <h2 className="text-3xl sm:text-4xl font-light text-white text-center mb-4">
            Certificates & Achievements
          </h2>
          <p className="text-gray-400 text-center mb-12 sm:mb-16">
            Professional certifications and learning milestones
          </p>

          <div className="relative max-w-2xl mx-auto">
            <div className="relative h-80 sm:h-96">
              {certificates.map((cert, index) => {
                const offset = index - currentIndex;
                const isVisible = Math.abs(offset) <= 2;

                if (!isVisible) return null;

                return (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-500 ease-out ${
                      offset === 0
                        ? 'z-30 scale-100 opacity-100'
                        : offset === 1 || offset === -1
                        ? 'z-20 scale-95 opacity-70'
                        : 'z-10 scale-90 opacity-40'
                    }`}
                    style={{
                      transform: `
                        translateX(${offset * 20}px)
                        translateY(${Math.abs(offset) * 10}px)
                        scale(${1 - Math.abs(offset) * 0.05})
                        rotateY(${offset * 5}deg)
                      `,
                    }}
                  >
                    <div
                      className={`bg-gradient-to-br ${cert.color} rounded-2xl p-6 sm:p-8 shadow-2xl border border-gray-700/50 backdrop-blur-sm h-full flex flex-col justify-between`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl sm:text-5xl">{cert.icon}</div>
                        <div className="flex items-center space-x-2 text-white/80">
                          <Calendar size={16} />
                          <span className="text-sm">{cert.date}</span>
                        </div>
                      </div>

                      <div className="flex-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                          {cert.title}
                        </h3>
                        <p className="text-white/90 font-medium mb-4">
                          {cert.issuer}
                        </p>
                        <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                          {cert.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center space-x-2">
                          <Award className="text-white/80" size={18} />
                          <span className="text-white/80 text-sm">
                            Certified
                          </span>
                        </div>
                        <a
                          href={cert.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors duration-300"
                        >
                          <span className="text-sm">View</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-center space-x-4 mt-8">
              <button
                onClick={prevCertificate}
                className="w-12 h-12 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <ChevronLeft size={20} />
              </button>

              <div className="flex space-x-2">
                {certificates.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-blue-500 w-6'
                        : 'bg-gray-600 hover:bg-gray-500'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextCertificate}
                className="w-12 h-12 bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 hover:scale-110"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="text-center mt-6">
              <span className="text-gray-400 text-sm">
                {currentIndex + 1} of {certificates.length} certificates
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;

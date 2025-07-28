import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'Hotel Booking Chatbot & Web App',
      description:
        'A Flask and Rasa-based hotel and travel booking assistant with a responsive Bootstrap 5 frontend.',
      textColor: 'text-white',
      tech: ['Flask', 'Rasa Framework', 'Bootstrap 5'],
      image:
        'https://images.pexels.com/photos/8566534/pexels-photo-8566534.jpeg',
      tag: 'Internship Project',
      githubLink:
        'https://github.com/vishalbisht/AI-Powered-Chatbot-for-Hotel-and-Travel-Booking-Support',
      descriptionLink:
        'https://www.linkedin.com/posts/yashhanda18_internship-ai-chatbot-activity-7350965078688493572-LV8P?utm_source=share&utm_medium=member_desktop&rcm=ACoAADwLfNkBXnlhQyjVhBuLWtVnDoKSmcTgNH4',
    },
    {
      title: 'Encoder-Only Transformer Model',
      description:
        'Custom Encoder-Only Transformer using Self-Attention and Positional Encoding for Sentiment Analysis.',
      textColor: 'text-white',
      tech: ['Tensorflow', 'Keras', 'Scikit-learn'],
      image:
        'https://images.pexels.com/photos/18069697/pexels-photo-18069697.png?_gl=1*1h0zc3c*_ga*MTc1OTMwNzcxMC4xNzUzMjUyMTE5*_ga_8JE65Q40S6*czE3NTMyNTIxMTgkbzEkZzEkdDE3NTMyNTIzNDckajYkbDAkaDA.',
      githubLink:
        'https://github.com/Handa1810/Encoder-Only-Transformer-Model-from-scratch',
      descriptionLink:
        'https://github.com/Handa1810/Encoder-Only-Transformer-Model-from-scratch',
    },
    {
      title: 'FAQ Text Generation with LSTM',
      description:
        'Question-based Text generator using LSTM for understanding NLP and Deep Learning Fundamentals.',
      textColor: 'text-white',
      tech: ['Tensorflow', 'Keras', 'NLTK'],
      image:
        'https://images.pexels.com/photos/2653362/pexels-photo-2653362.jpeg',
      tag: 'Work in Progress',
    },
    {
      title: 'BA Web Scraper & Sentiment Tool',
      description:
        'NLP pipeline for BA review scraping, sentiment analysis, and LDA-based topic modeling.',
      textColor: 'text-white',
      tech: ['BeautifulSoup', 'WordCloud', 'Scikit-learn'],
      image:
        'https://images.pexels.com/photos/6361842/pexels-photo-6361842.png',
      githubLink:
        'https://github.com/Handa1810/British-Airways-Sentiment-Analysis',
      descriptionLink:
        'https://www.linkedin.com/posts/yashhanda18_github-handa1810british-airways-sentiment-analysis-activity-7344054151569383424-Jlsh?utm_source=share&utm_medium=member_desktop&rcm=ACoAADwLfNkBXnlhQyjVhBuLWtVnDoKSmcTgNH4',
    },
    {
      title: 'Diabetes Prediction Ensemble Model',
      description:
        'An ensemble-based model for predicting diabetes using multiple machine learning algorithms.',
      textColor: 'text-white',
      tech: ['Scikit-Learn', 'Pandas', 'NumPy'],
      image:
        'https://images.pexels.com/photos/28585011/pexels-photo-28585011.jpeg',
      tag: 'Research Project',
    },
    {
      title: 'Dictionary Chrome Extension',
      description:
        'Chrome extension for definitions, translations, and Word of the Day via Flask API.',
      textColor: 'text-white',
      tech: ['Flask', 'Pandas', 'deep-translator'],
      image: 'https://images.pexels.com/photos/267669/pexels-photo-267669.jpeg',
      githubLink: 'https://github.com/Handa1810/DictionaryXYZ_Extension',
      descriptionLink:
        'https://www.linkedin.com/posts/yashhanda18_github-handa1810dictionaryxyzextension-activity-7341471794253484035-s6aY?utm_source=share&utm_medium=member_desktop&rcm=ACoAADwLfNkBXnlhQyjVhBuLWtVnDoKSmcTgNH4',
    },
    {
      title: 'Customer & Admin Management System',
      description:
        'Role-based Flask web app with separate dashboards for Admin and Customers to manage users and inventories using SQLAlchemy.',
      textColor: 'text-white',
      tech: ['Flask', 'SQLAlchemy', 'SQLite', 'Bootstrap5'],
      image:
        'https://images.pexels.com/photos/38568/apple-imac-ipad-workplace-38568.jpeg',
      tag: 'Practice Project',
      githubLink:
        'https://github.com/Handa1810/Customer-and-Admin-Management-System',
      descriptionLink:
        'https://github.com/Handa1810/Encoder-Only-Transformer-Model-from-scratch',
    },
    {
      title: 'Online Doc',
      description:
        'Health prediction web app using ML models to assess diabetes or heart disease risks from user data. Includes real-time analytics, downloadable reports, and a user-friendly dashboard.',
      textColor: 'text-white',
      tech: ['Flask', 'Scikit-learn', 'Pandas', 'Streamlit'],
      image: 'https://images.pexels.com/photos/305568/pexels-photo-305568.jpeg',
      tag: 'Practice Project',
      githubLink: 'https://github.com/Handa1810/OnlineDoc',
      descriptionLink:
        'https://github.com/Handa1810/Encoder-Only-Transformer-Model-from-scratch',
    },
  ];

  return (
    <section id="projects" className="relative bg-black overflow-hidden">
      {/* Portfolio Header */}
      <div className="py-16 sm:py-20 text-center">
        <h2 className="text-4xl sm:text-5xl font-light text-white">
          Portfolio
        </h2>
      </div>

      {/* Projects Section */}
      <div className="py-16 sm:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <h3 className="text-3xl sm:text-4xl font-light text-gray-800 text-center mb-12 sm:mb-16">
            My Featured Projects
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative">
                  {/* Project Image */}
                  <div className="relative h-48 sm:h-56 overflow-hidden">
                    {/* Conditional Tag Badge */}
                    {project.tag && (
                      <div className="absolute top-5 left-4 bg-gradient-to-r from-[#FFF5CC] via-[#FFD700] to-[#FFC300] text-[#4B3200] text-xs font-semibold px-3 py-1 rounded-full shadow-md z-10">
                        {project.tag}
                      </div>
                    )}

                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-70 z-0`}
                    />
                  </div>

                  {/* Top Right Icons */}
                  <div className="absolute top-4 right-4 flex space-x-2 z-10">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-300"
                      >
                        <Github size={16} className="text-white" />
                      </a>
                    )}
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h4 className="text-xl font-semibold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {project.title}
                    </h4>
                    <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* View Project Button */}
                    {project.descriptionLink && (
                      <a
                        href={project.descriptionLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-300"
                      >
                        <span>View Project Description</span>
                        <ArrowUpRight
                          size={16}
                          className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300"
                        />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;

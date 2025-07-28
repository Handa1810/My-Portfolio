import React from 'react';
import {
  Calendar,
  Code,
  Coffee,
  BookOpen,
  Zap,
  Briefcase,
  GraduationCap,
  Brain,
} from 'lucide-react';

interface LatestUpdatesProps {
  onViewAll: () => void;
}

const LatestUpdates: React.FC<LatestUpdatesProps> = ({ onViewAll }) => {
  const updates = [
    {
      date: 'July 28, 2025',
      title: 'Launched New Portfolio Website',
      description:
        'Just finished building my new portfolio to showcase my Projects and Certifications. Features a unique particle background and responsive design.',
      icon: Code,
      color: 'bg-blue-500',
      category: 'Development',
    },
    {
      date: 'July 16, 2025',
      title: 'Completed Internship at Marksman Technologies Pvt. Ltd.',
      description:
        'Built an AI-powered hotel and travel booking assistant using Flask, RASA, and SQLite3, integrating chatbot support, dashboards, and admin tools into a full-stack web system.',
      icon: Briefcase,
      color: 'bg-orange-500',
      category: 'Internship',
    },
    {
      date: 'July 09, 2025',
      title: 'Started Learning Agentic AI and RAG',
      description:
        'Exploring Agentic AI systems and Retrieval-Augmented Generation (RAG) to develop intelligent, context-aware applications.',
      icon: BookOpen,
      color: 'bg-purple-500',
      category: 'Learning',
    },
    {
      date: 'June 27, 2025',
      title: 'Completed End-to-End NLP Project on British Airways Reviews',
      description:
        'Performed sentiment analysis and topic modeling on real customer reviews using TextBlob, VADER, and LDA to extract actionable insights for customer experience and brand perception.',
      icon: Brain,
      color: 'bg-green-500',
      category: 'Project',
    },
    {
      date: 'June 10, 2025',
      title: 'Received 6th Semester Result',
      description:
        'Achieved an SGPA of 9.23 with top grades in Compiler Construction (A+), Artificial Intelligence (A), and Deep Neural Networks (A).',
      icon: GraduationCap,
      color: 'bg-red-500',
      category: 'Academic',
    },
  ];

  return (
    <section id="updates" className="py-16 sm:py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-light text-white text-center mb-4">
            Latest Updates
          </h2>
          <p className="text-gray-400 text-center mb-12 sm:mb-16">
            What I've been working on recently
          </p>

          <div className="space-y-6 sm:space-y-8">
            {updates.map((update, index) => (
              <div
                key={index}
                className="group bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8 hover:bg-gray-900/70 hover:border-gray-700 transition-all duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
                  {/* Icon */}
                  <div
                    className={`${update.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <update.icon className="text-white" size={20} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h3 className="text-lg sm:text-xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                        {update.title}
                      </h3>
                      <div className="flex items-center space-x-3 mt-2 sm:mt-0">
                        <span className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-full font-medium">
                          {update.category}
                        </span>
                        <span className="text-gray-400 text-sm">
                          {update.date}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-300 leading-relaxed">
                      {update.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <button
              onClick={onViewAll}
              className="group inline-flex items-center space-x-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 rounded-xl text-gray-300 hover:text-white transition-all duration-300"
            >
              <span>View All Updates</span>
              <Calendar
                size={16}
                className="group-hover:scale-110 transition-transform duration-300"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestUpdates;

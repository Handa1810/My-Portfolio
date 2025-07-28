import React, { useState } from 'react';
import {
  Calendar,
  Code,
  Coffee,
  BookOpen,
  Zap,
  Briefcase,
  GraduationCap,
  Brain,
  Award,
  Users,
  Lightbulb,
  Target,
  ArrowLeft,
  Filter,
} from 'lucide-react';

interface ViewAllUpdatesProps {
  onBack: () => void;
}

const ViewAllUpdates: React.FC<ViewAllUpdatesProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const allUpdates = [
    {
      date: 'July 28, 2025',
      title: 'Launched New Portfolio Website',
      description:
        'Successfully launched my redesigned personal portfolio to showcase key projects, certifications, and professional milestones. It features an interactive particle background, responsive layout, and modern UI built with React and Tailwind CSS.',
      icon: Code,
      color: 'bg-blue-500',
      category: 'Development',
    },
    {
      date: 'July 16, 2025',
      title: 'Completed Internship at Marksman Technologies Pvt. Ltd.',
      description:
        'Completed a full-time internship where I developed an AI-powered hotel and travel booking assistant. Built using Flask, RASA, and SQLite3, the system included chatbot integration, user/admin dashboards, and automated booking workflows.',
      icon: Briefcase,
      color: 'bg-orange-500',
      category: 'Internship',
    },
    {
      date: 'July 09, 2025',
      title:
        'Started Learning Agentic AI and Retrieval-Augmented Generation (RAG)',
      description:
        'Began exploring Agentic AI architectures and Retrieval-Augmented Generation (RAG) techniques to build dynamic, context-aware systems with better reasoning and adaptability in real-world applications.',
      icon: BookOpen,
      color: 'bg-purple-500',
      category: 'Learning',
    },
    {
      date: 'June 27, 2025',
      title: 'Completed NLP Project on British Airways Review Analysis',
      description:
        'Executed a complete NLP pipeline on British Airways customer reviews, performing sentiment analysis using TextBlob and VADER, and topic modeling using LDA. The goal was to extract meaningful insights into customer satisfaction and brand perception.',
      icon: Brain,
      color: 'bg-green-500',
      category: 'Project',
    },
    {
      date: 'June 21, 2025',
      title: 'Developed Dictionary Chrome & Edge Extension',
      description:
        'Built a cross-browser dictionary extension for Chrome and Edge that provides instant definitions, translations, and “Word of the Day” using a custom Flask API. Integrated deep-translator and other NLP tools for multilingual support.',
      icon: Brain,
      color: 'bg-green-500',
      category: 'Project',
    },
    {
      date: 'June 10, 2025',
      title: 'Achieved SGPA of 9.23 in 6th Semester',
      description:
        'Secured a Semester Grade Point Average (SGPA) of 9.23 with top grades in core subjects: Compiler Construction (A+), Artificial Intelligence (A), and Deep Neural Networks (A).',
      icon: GraduationCap,
      color: 'bg-red-500',
      category: 'Academic',
    },
    {
      date: 'April 27, 2025',
      title: 'Joined as AI & Automation Intern at Marksman Technologies',
      description:
        'Started my internship as an AI & Automation Intern at Marksman Technologies Pvt. Ltd., offered through Amity University Uttar Pradesh. Responsibilities included automation tasks and AI chatbot development.',
      icon: Code,
      color: 'bg-blue-500',
      category: 'Internship',
    },
    {
      date: 'April 27, 2025',
      title: 'Earned Certification from IIT Madras Workshop',
      description:
        'Successfully completed a workshop titled “Transformers and Generative Models for Visual Tasks,” hosted by the Indian Institute of Technology (IIT) Madras. Gained hands-on experience with cutting-edge computer vision techniques.',
      icon: Code,
      color: 'bg-blue-500',
      category: 'Certification',
    },
  ];

  const categories = [
    'All',
    'Learning',
    'Project',
    'Achievement',
    'Certification',
  ];

  const filteredUpdates =
    selectedCategory === 'All'
      ? allUpdates
      : allUpdates.filter((update) => update.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black text-white relative">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        {/* Header */}
        <div className="max-w-4xl mx-auto mb-8 sm:mb-12">
          <button
            onClick={onBack}
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors duration-300 mb-6"
          >
            <ArrowLeft size={20} />
            <span>Back to Portfolio</span>
          </button>

          <h1 className="text-3xl sm:text-4xl font-light text-white mb-4">
            All Updates
          </h1>
          <p className="text-gray-400 text-lg">
            A comprehensive timeline of my recent activities, projects, and
            achievements
          </p>
        </div>

        {/* Category Filter */}
        <div className="max-w-4xl mx-auto mb-8 sm:mb-12">
          <div className="flex items-center space-x-4 mb-6">
            <Filter size={20} className="text-gray-400" />
            <span className="text-gray-400">Filter by category:</span>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Updates Grid */}
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6 sm:space-y-8">
            {filteredUpdates.map((update, index) => (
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
                        <span className="text-gray-400 text-sm flex items-center">
                          <Calendar size={14} className="mr-1" />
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
        </div>

        {/* Closing Quote */}
        {/* Closing Quote */}
        <div className="mt-16 text-center max-w-xl mx-auto px-4">
          <p className="text-base sm:text-lg text-gray-400 italic leading-relaxed">
            “You don’t have to be great to start, but you have to start to be
            great.”
          </p>
          <p className="text-xs text-gray-500 mt-1">— Zig Ziglar</p>
        </div>
      </div>
    </div>
  );
};

export default ViewAllUpdates;

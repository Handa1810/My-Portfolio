import React from 'react';
import { Briefcase, GraduationCap, Award, MapPin } from 'lucide-react';

const Timeline: React.FC = () => {
  const timelineItems = [
    {
      date: 'May 2025 - Jul 2025',
      title: 'AI & Automation Intern',
      company: 'Marksman Technologies Pvt. Ltd.',
      location: 'Remote',
      description:
        'Built a full-stack AI-powered hotel and travel booking assistant using Flask and RASA. Led backend development, chatbot integration, and dashboards with SQLite and Bootstrap5, gaining hands-on experience in AI and full-stack development.',
      icon: Briefcase,
      color: 'bg-blue-500',
      achievements: [
        'Built AI chatbot using Flask & RASA',
        'Led full-stack integration with SQLite',
        'Improved team productivity by 45%',
      ],
    },
    {
      date: 'Sept 2023 - Present',
      title: 'Bachelor of Science in Programming and Data Science',
      company: 'Indian Institute of Technology, Madras',
      location: 'Online Degree',
      description:
        'Enrolled in IIT Madras’ cutting-edge online B.Sc. program with a strong foundation in Python, statistics, machine learning, and full-stack development. Applied concepts through hands-on projects in data analysis, modeling, and interactive web tools.',
      icon: GraduationCap,
      color: 'bg-green-500',
      achievements: [
        'CGPA: 7.0 / 10.0',
        'Expected Graduation: 2026',
        'Specialized in Machine Learning & Web Development',
        'Built end-to-end predictive analysis projects',
      ],
    },
    {
      date: 'Sept 2022 – Present',
      title: 'Bachelor of Technology in Computer Science and Engineering',
      company: 'Amity University Uttar Pradesh',
      location: 'Noida, Uttar Pradesh',
      description:
        'Pursuing B.Tech with a focus on core computer science fundamentals, data structures, algorithms, and software engineering. Gaining practical experience through academic projects and collaborative coding environments.',
      icon: GraduationCap,
      color: 'bg-purple-500',
      achievements: [
        'Current CGPA: 8.84 / 10.0',
        'Expected Graduation: 2026',
        'Ranked in top 5% of batch',
      ],
    },
    {
      date: 'April 2020 - April 2022',
      title: 'Senior Secondary (CBSE)',
      company: 'MCL Saraswati Bal Mandir',
      location: 'Hari Nagar, Delhi',
      description:
        'Completed Class 12th with core subjects including Physics, Chemistry, Mathematics, and Biology. Also prepared rigorously for the JEE entrance exam.',
      icon: GraduationCap,
      color: 'bg-orange-500',
      achievements: [
        'Scored 84.25% in CBSE Board Exams',
        'Second highest scorer in English',
        'Ranked in Top 5% of batch in Chemistry',
      ],
    },
  ];

  return (
    <section className="py-16 sm:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-light text-gray-800 text-center mb-12 sm:mb-16">
          My Journey
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line - Hidden on mobile, visible on larger screens */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-300"></div>

            {timelineItems.map((item, index) => (
              <div key={index} className="relative mb-12 sm:mb-16 last:mb-0">
                <div
                  className={`flex flex-col lg:flex-row lg:items-center ${
                    index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`w-full lg:w-5/12 ${
                      index % 2 === 0 ? 'lg:text-right lg:pr-8' : 'lg:pl-8'
                    }`}
                  >
                    <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-start space-x-4 lg:space-x-0">
                        {/* Mobile Icon */}
                        <div
                          className={`lg:hidden ${item.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}
                        >
                          <item.icon className="text-white" size={20} />
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-1">
                              {item.title}
                            </h3>
                            <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                              {item.date}
                            </span>
                          </div>

                          <h4 className="text-base sm:text-lg text-gray-700 font-medium mb-2">
                            {item.company}
                          </h4>

                          <div className="flex items-center text-gray-500 text-sm mb-4">
                            <MapPin size={14} className="mr-1" />
                            {item.location}
                          </div>

                          <p className="text-gray-600 leading-relaxed mb-4">
                            {item.description}
                          </p>

                          {/* Achievements */}
                          <div className="space-y-2">
                            <h5 className="text-sm font-semibold text-gray-700">
                              Key Achievements:
                            </h5>
                            <ul className="space-y-1">
                              {item.achievements.map(
                                (achievement, achIndex) => (
                                  <li
                                    key={achIndex}
                                    className="text-sm text-gray-600 flex items-start"
                                  >
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                                    {achievement}
                                  </li>
                                )
                              )}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Timeline dot */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                    <div
                      className={`w-14 h-14 ${item.color} rounded-full flex items-center justify-center shadow-lg border-4 border-white`}
                    >
                      <item.icon className="text-white" size={24} />
                    </div>
                  </div>

                  {/* Spacer for desktop layout */}
                  <div className="hidden lg:block w-5/12"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;

import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        <div>
          <h2 className="text-5xl sm:text-6xl font-light text-gray-800 mb-8 sm:mb-10">
            Hi, I'm Yash Handa
          </h2>
          <div className="space-y-6 sm:space-y-8 text-lg sm:text-xl text-gray-700 leading-relaxed">
            <p>
              A Python developer and AI enthusiast from Delhi, specializing in
              Advanced AI and the development of intelligent, data-centric
              applications.
            </p>
            <p>
              I love building intelligent systems and exploring how tech can
              solve meaningful, real-world problems. When I’m not coding, I like
              learning about new tools, trying out ideas, or taking photos.
            </p>
            <p>Feel free to explore my work or get in touch!</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

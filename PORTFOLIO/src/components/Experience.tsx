import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      company: "Linux World Informatics Pvt. Ltd.",
      position: "DevOps & AI/ML Intern",
      duration: "June 2025 - August 2025",
      location: "Remote",
      description: "Worked on containerization projects using Docker, implemented CI/CD pipelines, and developed machine learning models for automation tasks.",
      achievements: [
        "Reduced deployment time by 40% through Docker containerization",
        "Implemented automated testing pipelines using Jenkins",
        "Developed ML models for predictive maintenance"
      ],
      logo: "🐧",
      gradient: "from-blue-400 to-cyan-400"
    },
    {
      id: 2,
      company: "CodSoft",
      position: "Full Stack Developer Intern",
      duration: "March 2024 - May 2024",
      location: "Remote",
      description: "Developed responsive web applications using React and Node.js, collaborated with cross-functional teams, and implemented modern UI/UX designs.",
      achievements: [
        "Built 3 full-stack web applications",
        "Improved application performance by 35%",
        "Implemented responsive design principles"
      ],
      logo: "💻",
      gradient: "from-purple-400 to-pink-400"
    },
    {
      id: 3,
      company: "Cognifyz Technologies",
      position: "Web Development Intern",
      duration: "June 2024 - July 2024",
      location: "Remote",
      description: "Focused on frontend development, created interactive user interfaces, and optimized web applications for better user experience.",
      achievements: [
        "Developed interactive web components",
        "Optimized page load times by 50%",
        "Implemented accessibility best practices"
      ],
      logo: "🌟",
      gradient: "from-green-400 to-teal-400"
    }
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
            Experience
          </h2>
          <div className="w-40 h-1 mx-auto bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full mb-4 animate-pulse"></div>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto">
            My professional journey and internship experiences in tech
          </p>
        </motion.div>
        <div className="relative">
          {/* Animated Timeline Line */}
          <motion.div
            className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 rounded-full hidden lg:block animate-pulse"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
          ></motion.div>
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: index % 2 === 0 ? -80 : 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2, ease: 'easeOut' }}
                className={`flex flex-col lg:flex-row items-center gap-8 relative z-10 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Animated Timeline Node */}
                <motion.div
                  className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full border-4 border-gray-900 z-20 shadow-xl animate-pulse"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.2, type: 'spring', stiffness: 200 }}
                  whileHover={{ scale: 1.15, boxShadow: '0 0 24px 8px #a5b4fc' }}
                ></motion.div>
                {/* Content Card */}
                <motion.div
                  whileHover={{ scale: 1.03, boxShadow: '0 8px 32px 0 rgba(0,0,0,0.25)' }}
                  className="flex-1 max-w-xl bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-transparent hover:border-gradient-to-r hover:from-cyan-400 hover:to-pink-400 shadow-xl transition-all relative overflow-hidden"
                >
                  {/* Animated Gradient Border */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-all duration-500 z-0"></div>
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4 z-10">
                    <motion.div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-r ${exp.gradient} flex items-center justify-center text-3xl shadow-lg animate-pulse`}
                      whileHover={{ scale: 1.15, rotate: 8 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                    >
                      {exp.logo}
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1 animate-fade-in">{exp.company}</h3>
                      <p className="text-cyan-400 font-medium mb-2 animate-fade-in">{exp.position}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-gray-400 animate-fade-in">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Description */}
                  <p className="text-gray-200 mb-4 leading-relaxed z-10 animate-fade-in">
                    {exp.description}
                  </p>
                  {/* Achievements */}
                  <div className="space-y-2 mb-4 z-10 animate-fade-in">
                    <h4 className="text-sm font-semibold text-gray-300">Key Achievements:</h4>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="text-sm text-gray-400 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full mt-2 flex-shrink-0"></span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
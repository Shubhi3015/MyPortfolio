import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Cloud, Brain, BarChart3, Wrench, Monitor, Server } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: Monitor,
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "React" }
      ],
      color: "from-cyan-400 to-blue-400"
    },
    {
      title: "Backend",
      icon: Server,
      skills: [
        { name: "Node.js" },
        { name: "Java" },
        { name: "Shell" }
      ],
      color: "from-green-400 to-teal-400"
    },
    {
      title: "AI/ML",
      icon: Brain,
      skills: [
        { name: "Python" },
        { name: "Langchain" },
        { name: "TensorFlow" },
        { name: "Scikit-Learn" },
        { name: "Streamlit" },
        { name: "Gradio" },
        { name: "Agentic AI" },
        { name: "Gen AI" }
      ],
      color: "from-purple-400 to-pink-400"
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      skills: [
        { name: "AWS" },
        { name: "Docker" },
        { name: "Linux" },
        { name: "Jenkins" }
      ],
      color: "from-orange-400 to-red-400"
    },
    {
      title: "Database",
      icon: Database,
      skills: [
        { name: "SQL" },
        { name: "MongoDB" }
      ],
      color: "from-yellow-400 to-orange-400"
    },
    {
      title: "Other Skills",
      icon: Wrench,
      skills: [
        { name: "Power BI" },
        { name: "DSA" },
        { name: "Problem Solving" },
        { name: "C" },
        { name: "C++" }
      ],
      color: "from-indigo-400 to-purple-400"
    }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my technical expertise across various domains
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-xl hover:shadow-2xl transition-all relative overflow-hidden"
            >
              <div className="flex items-center space-x-4 mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center shadow-lg animate-pulse`}>
                  <category.icon className="w-10 h-10 text-white drop-shadow-lg" />
                </div>
                <h3 className="text-2xl font-bold text-white drop-shadow-lg">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`px-4 py-2 rounded-full bg-gradient-to-r ${category.color} text-white font-semibold shadow-md transition-transform duration-200 hover:scale-110 hover:shadow-xl hover:bg-opacity-90 cursor-pointer text-base`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Skill Icons */}
        <div className="absolute inset-0 pointer-events-none">
          {[Code, Database, Cloud, Brain, BarChart3, Wrench].map((Icon, index) => (
            <motion.div
              key={index}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, 0],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{
                duration: 3 + index * 0.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute text-gray-600"
              style={{
                left: `${10 + index * 15}%`,
                top: `${20 + (index % 2) * 60}%`,
              }}
            >
              <Icon className="w-8 h-8" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Smartphone, Bot, Target, Share2, Package, MessageCircle } from 'lucide-react';

const Projects = () => {
  // Merge all projects into a single array
  const projects = [
    {
      id: 1,
      title: "Smart Pay Planner",
      description: "An intelligent financial planning application that helps users manage their expenses, track spending patterns, and plan future payments with AI-powered insights.",
      icon: Smartphone,
      tags: ["React", "Node.js", "AI/ML", "Financial"],
      gradient: "from-cyan-400 to-blue-500",
      demoLink: "https://smartpay-plannerlink.streamlit.app/",
      codeLink: "https://github.com/Shubhi3015/SmartPay-Planner"
    },
    {
      id: 2,
      title: "Medical Symptom Checker Chatbot",
      description: "AI-powered chatbot that analyzes symptoms and provides preliminary medical guidance using natural language processing and machine learning algorithms.",
      icon: Bot,
      tags: ["Python", "NLP", "TensorFlow", "Healthcare"],
      gradient: "from-purple-400 to-pink-500",
      demoLink: "https://github.com/Shubhi3015/MEDICAL-SYMPTOM-CHATBOT",
      codeLink: "https://github.com/Shubhi3015/MEDICAL-SYMPTOM-CHATBOT"
    },
    {
      id: 3,
      title: "AI-powered Career Guidance System",
      description: "Intelligent system that analyzes user profiles, skills, and preferences to provide personalized career recommendations and growth paths.",
      icon: Target,
      tags: ["Python", "Machine Learning", "Data Analysis", "Career"],
      gradient: "from-green-400 to-teal-500",
      demoLink: "https://career-guidance-model-2ll22mlyucj8tgccejfdbp.streamlit.app/",
      codeLink: "https://github.com/Shubhi3015/Career-Guidance-Model.git"
    },
    {
      id: 4,
      title: "Multi-platform Social Media Poster",
      description: "Automated tool that enables users to post content across multiple social media platforms simultaneously with scheduling and analytics features.",
      icon: Share2,
      tags: ["React", "API Integration", "Automation", "Social Media"],
      gradient: "from-orange-400 to-red-500",
      demoLink: "https://multiposter-link.streamlit.app/",
      codeLink: "https://github.com/Shubhi3015/MultiPoster"
    },
    {
      id: 5,
      title: "Docker and Linux Menu-Based Project",
      description: "Interactive command-line tool that simplifies Docker container management and Linux system administration through an intuitive menu interface.",
      icon: Package,
      tags: ["Docker", "Linux", "Shell Scripting", "DevOps"],
      gradient: "from-indigo-400 to-purple-500",
      demoLink: "#",
      codeLink: "#"
    },
    {
      id: 6,
      title: "Communication Hub",
      description: "Centralized platform for team communication featuring real-time messaging, file sharing, video calls, and project collaboration tools.",
      icon: MessageCircle,
      tags: ["React", "Node.js", "Socket.io", "WebRTC"],
      gradient: "from-yellow-400 to-orange-500",
      demoLink: "",
      codeLink: "https://github.com/Shubhi3015/communication-hub.git"
    },
    {
      id: 7,
      title: "CI/CD Pipeline",
      description: "A robust Continuous Integration/Continuous Delivery pipeline for a Python Flask application using Jenkins, Docker, and GitHub. Automated builds, tests, and deployments for reliable software delivery.",
      icon: Package,
      tags: ["CI/CD", "DevOps", "Jenkins", "Docker", "Python", "Flask"],
      gradient: "from-blue-500 to-green-500",
      demoLink: "https://www.linkedin.com/posts/shubhi227_ci-cd-devops-activity-7354404043965808642-s7eB?utm_source=share&utm_medium=member_desktop&rcm=ACoAADhw06gBSaAwYbcnpThztyCnK9-9frz9gko",
      codeLink: "https://www.linkedin.com/posts/shubhi227_ci-cd-devops-activity-7354404043965808642-s7eB?utm_source=share&utm_medium=member_desktop&rcm=ACoAADhw06gBSaAwYbcnpThztyCnK9-9frz9gko"
    }
  ];

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-x">
            Projects
          </h2>
          <div className="w-40 h-1 mx-auto bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-full mb-4 animate-pulse"></div>
          <p className="text-gray-300 text-xl max-w-2xl mx-auto">
            A showcase of my most impactful, innovative, and technical projects
          </p>
        </motion.div>
        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border-2 border-transparent hover:border-gradient-to-r hover:from-cyan-400 hover:to-pink-400 shadow-xl hover:shadow-2xl transition-all h-full flex flex-col overflow-hidden animate-fade-in-up"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              whileHover={{ scale: 1.05, rotate: -1 }}
            >
              {/* Animated Gradient Border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 rounded-3xl blur opacity-30 group-hover:opacity-60 transition-all duration-500 z-0"></div>
                {/* Project Icon */}
              <div className="flex items-center justify-center mb-6 z-10">
                <motion.div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${project.gradient} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg animate-pulse`}
                  whileHover={{ rotate: 8, scale: 1.15 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                    <project.icon className="w-10 h-10 text-white drop-shadow-lg" />
                </motion.div>
                </div>
                {/* Project Title */}
              <h3 className="text-2xl font-bold text-white mb-3 text-center z-10 animate-fade-in">
                  {project.title}
                </h3>
                {/* Project Description */}
              <p className="text-gray-200 text-base leading-relaxed mb-4 flex-grow text-center z-10 animate-fade-in">
                  {project.description}
                </p>
                {/* Project Tags */}
              <div className="flex flex-wrap gap-2 mb-6 justify-center z-10">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                    className="px-3 py-1 bg-gray-700/50 rounded-full text-xs text-gray-300 border border-gray-600/50 animate-fade-in"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {/* Project Links */}
              <div className="flex gap-3 justify-center z-10">
                {project.demoLink && project.demoLink !== "#" && (
                  <motion.a
                    href={project.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-pink-500 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-cyan-500/25 transition-all animate-fade-in"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm font-medium">Live Demo</span>
                  </motion.a>
                )}
                {project.codeLink && project.codeLink !== "#" && (
                  <motion.a
                    href={project.codeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 bg-gray-700 text-white px-4 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-600 transition-all animate-fade-in"
                  >
                    <Github className="w-4 h-4" />
                    <span className="text-sm font-medium">Code</span>
                  </motion.a>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
import React from 'react';
import { motion } from 'framer-motion';
import { AcademicCapIcon, LightBulbIcon, RocketLaunchIcon } from '@heroicons/react/24/outline';
import profileImage from '../assets/profile.jpg.jpg';

const About = () => {
  const highlights = [
    {
      icon: <AcademicCapIcon className="w-8 h-8" />,
      title: "BTech CSE Student",
      description: "Pursuing Computer Science Engineering at Graphic Era Hill University, Dehradun with focus on full-stack development."
    },
    {
      icon: <LightBulbIcon className="w-8 h-8" />,
      title: "Problem Solver",
      description: "Solved 500+ problems on LeetCode with contest rating of 1530 (Top 36%), strong in DSA and logical thinking."
    },
    {
      icon: <RocketLaunchIcon className="w-8 h-8" />,
      title: "ML Enthusiast",
      description: "Learning Machine Learning technologies and exploring AI-driven solutions for real-world applications."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Get to know more about my background, interests, and what drives me
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="w-80 h-80 rounded-full bg-gradient-to-br from-indigo-400 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                  <img 
                    src={profileImage} 
                    alt="Mohd Mukrram" 
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              {/* Floating elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center"
              >
                <span className="text-2xl">🚀</span>
              </motion.div>
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-400 rounded-full flex items-center justify-center"
              >
                <span className="text-2xl">💡</span>
              </motion.div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                Hello! I'm <strong className="text-indigo-600 dark:text-indigo-400">Mohd Mukrram</strong>, 
                currently pursuing B.Tech in Computer Science Engineering at Graphic Era Hill University, Dehradun. 
                I am a passionate Full-Stack Developer with hands-on experience in building web applications, 
                and I am currently learning and exploring the exciting world of Machine Learning.
              </p>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                I enjoy solving problems and improving my coding skills on LeetCode, where I have solved 500+ problems 
                and achieved a contest rating of 1530 (Top 36%). My focus on Data Structures and Algorithms has helped 
                me strengthen my problem-solving abilities and logical thinking.
              </p>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                My future goal is to grow as a Machine Learning Engineer, while continuing to enhance my expertise 
                in full-stack development and AI-driven technologies. I believe in creating innovative solutions 
                that bridge the gap between traditional web development and cutting-edge artificial intelligence.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid gap-4 mt-8">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

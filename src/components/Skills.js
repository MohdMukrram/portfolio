import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 85, color: "bg-blue-500" },
        { name: "Python", level: 75, color: "bg-green-500" },
        { name: "JavaScript", level: 70, color: "bg-yellow-500" },
        { name: "HTML & CSS", level: 90, color: "bg-orange-500" },
        { name: "Java", level: 50, color: "bg-red-500" }
      ]
    },
    {
      title: "Full Stack Development",
      skills: [
        { name: "React.js", level: 70, color: "bg-cyan-500" },
        { name: "Node.js", level: 65, color: "bg-green-600" },
        { name: "Express.js", level: 65, color: "bg-gray-700" },
        { name: "MongoDB", level: 60, color: "bg-green-700" }
      ]
    },
    {
      title: "Machine Learning (Learning)",
      skills: [
        { name: "Pandas", level: 70, color: "bg-purple-500" },
        { name: "NumPy", level: 70, color: "bg-blue-600" },
        { name: "Scikit-learn", level: 60, color: "bg-orange-600" },
        { name: "TensorFlow", level: 40, color: "bg-red-600" }
      ]
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "MySQL", level: 75, color: "bg-blue-700" },
        { name: "Git/GitHub", level: 70, color: "bg-gray-800" },
        { name: "VS Code", level: 90, color: "bg-blue-500" },
        { name: "LeetCode", level: 85, color: "bg-yellow-600" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Technologies and tools I work with to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: categoryIndex * 0.1 + skillIndex * 0.1 
                    }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700 dark:text-gray-300 font-medium">
                        {skill.name}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 text-sm">
                        {skill.level}%
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1.5, 
                          delay: categoryIndex * 0.1 + skillIndex * 0.1,
                          ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                        className={`h-2 rounded-full ${skill.color}`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Cloud */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            Other Technologies
          </h3>
          
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "REST APIs", "Postman", "Bootstrap", "Responsive Design", "Problem Solving",
              "Data Structures", "Algorithms", "Competitive Programming", "Jupyter Notebook", "Linux",
              "Matplotlib", "Seaborn", "Flask", "FastAPI", "Figma"
            ].map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900 dark:to-purple-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium hover:shadow-md transition-all cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

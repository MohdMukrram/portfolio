import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DocumentArrowDownIcon, StarIcon, CodeBracketIcon } from '@heroicons/react/24/outline';

const Profiles = () => {
  const [githubStats, setGithubStats] = useState(null);
  const [leetcodeStats, setLeetcodeStats] = useState(null);

  // Mock data for demonstration (replace with actual API calls)
  useEffect(() => {
    // Simulate API calls with mock data
    setGithubStats({
      publicRepos: 42,
      followers: 156,
      following: 89,
      totalStars: 234,
      topRepos: [
        { name: "smart-farm-connect", stars: 45, language: "Python" },
        { name: "ai-shield", stars: 38, language: "JavaScript" },
        { name: "fake-product-detector", stars: 29, language: "Python" },
        { name: "portfolio-optimizer", stars: 22, language: "Python" }
      ]
    });

    setLeetcodeStats({
      totalSolved: 511,
      easy: 158,
      medium: 306,
      hard: 47,
      ranking: 1530,
      acceptanceRate: 85.2
    });
  }, []);

  const profileCards = [
    {
      title: "GitHub Profile",
      description: "Check out my open source contributions and projects",
      icon: <CodeBracketIcon className="w-8 h-8" />,
      url: "https://github.com/MohdMukrram",
      color: "from-gray-700 to-gray-900",
      stats: githubStats ? [
        { label: "Public Repos", value: githubStats.publicRepos },
        { label: "Total Stars", value: githubStats.totalStars },
        { label: "Followers", value: githubStats.followers }
      ] : []
    },
    {
      title: "LeetCode Profile",
      description: "My competitive programming journey and problem-solving skills",
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.813 2.133 8.021-.069l9.047-8.95a1.375 1.375 0 0 0-1.943-1.943l-9.047 8.95a3.18 3.18 0 0 1-4.508.044l-4.243-4.16a3.306 3.306 0 0 1-.236-.236 3.18 3.18 0 0 1-.764-1.084 3.18 3.18 0 0 1-.209-.691 3.18 3.18 0 0 1-.037-1.364 3.18 3.18 0 0 1 .723-1.264l3.854-4.126L14.724 1.5a.25.25 0 0 1 .354 0l3.75 3.75a.25.25 0 0 1 0 .354l-2.83 2.83a.25.25 0 0 0 0 .354l.707.707a.25.25 0 0 0 .354 0l2.83-2.83a1.75 1.75 0 0 0 0-2.474L15.139.438A1.374 1.374 0 0 0 14.178 0h-.695z"/>
        </svg>
      ),
      url: "https://leetcode.com/u/Mohdmukrram/",
      color: "from-orange-500 to-yellow-500",
      stats: leetcodeStats ? [
        { label: "Problems Solved", value: leetcodeStats.totalSolved },
        { label: "Acceptance Rate", value: `${leetcodeStats.acceptanceRate}%` },
        { label: "Ranking", value: leetcodeStats.ranking }
      ] : []
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            My <span className="gradient-text">Profiles</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore my coding journey and achievements across different platforms
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {profileCards.map((profile, index) => (
            <motion.div
              key={profile.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 card-hover"
            >
              <div className={`bg-gradient-to-r ${profile.color} p-6 text-white`}>
                <div className="flex items-center space-x-4 mb-4">
                  {profile.icon}
                  <div>
                    <h3 className="text-2xl font-bold">{profile.title}</h3>
                    <p className="opacity-90">{profile.description}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  {profile.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="text-center">
                      <div className="text-2xl font-bold">{stat.value}</div>
                      <div className="text-sm opacity-80">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-6">
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Visit Profile
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* GitHub Top Repositories */}
        {githubStats && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              Top GitHub Repositories
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {githubStats.topRepos.map((repo, index) => (
                <motion.div
                  key={repo.name}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 card-hover"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {repo.name}
                    </h4>
                    <div className="flex items-center space-x-1 text-yellow-500">
                      <StarIcon className="w-4 h-4" />
                      <span className="text-sm font-medium">{repo.stars}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-medium">
                      {repo.language}
                    </span>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={`https://github.com/MohdMukrram/${repo.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium text-sm"
                    >
                      View Repository →
                    </motion.a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* LeetCode Progress */}
        {leetcodeStats && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-8">
              LeetCode Progress
            </h3>
            
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <div className="grid md:grid-cols-4 gap-6 text-center">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-green-500">{leetcodeStats.easy}</div>
                  <div className="text-gray-600 dark:text-gray-400">Easy</div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-yellow-500">{leetcodeStats.medium}</div>
                  <div className="text-gray-600 dark:text-gray-400">Medium</div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{width: '65%'}}></div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-red-500">{leetcodeStats.hard}</div>
                  <div className="text-gray-600 dark:text-gray-400">Hard</div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-red-500 h-2 rounded-full" style={{width: '25%'}}></div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-indigo-500">{leetcodeStats.totalSolved}</div>
                  <div className="text-gray-600 dark:text-gray-400">Total Solved</div>
                  <div className="text-sm text-gray-500 dark:text-gray-500">
                    Rank: #{leetcodeStats.ranking}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Resume Download */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Want to know more?</h3>
            <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
              Download my resume to get a comprehensive overview of my experience, 
              education, and achievements in detail.
            </p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/resume/Mohd_Mukrram_resume.pdf"
              download
              className="inline-flex items-center px-8 py-4 bg-white text-indigo-600 font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <DocumentArrowDownIcon className="w-5 h-5 mr-2" />
              Download Resume (PDF)
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Profiles;

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Brain, Cloud } from 'lucide-react';

const Skills = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const skillCategories = [
    {
      icon: Code,
      title: 'PROGRAMMING LANGUAGES',
      skills: [
        { name: 'Python', level: 90 },
        { name: 'C', level: 80 },
        { name: 'SQL', level: 85 },
        { name: 'Java', level: 75 }
      ]
    },
    {
      icon: Brain,
      title: 'AI & ML FRAMEWORKS',
      skills: [
        { name: 'PyTorch', level: 88 },
        { name: 'OpenCV', level: 82 },
        { name: 'Scikit-Learn', level: 80 },
        { name: 'Pandas', level: 85 }
      ]
    },
    {
      icon: Cloud,
      title: 'CLOUD & TOOLS',
      skills: [
        { name: 'Google Cloud Platform', level: 78 },
        { name: 'Flutter', level: 83 },
        { name: 'Android Studio', level: 80 },
        { name: 'Figma', level: 75 }
      ]
    }
  ];

  const SkillBar = ({ skill, index, categoryIndex, inView }) => {
    const [progressRef, progressInView] = useInView({
      threshold: 0.5,
      triggerOnce: true
    });

    return (
      <motion.div
        ref={progressRef}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: categoryIndex * 0.2 + index * 0.1 }}
        className="flex items-center justify-between gap-4"
      >
        <span className="font-accent font-medium text-white flex-shrink-0 min-w-0">
          {skill.name}
        </span>
        <div className="flex-1 max-w-32 h-2 bg-primary-purple/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary-purple to-primary-blue rounded-full relative overflow-hidden"
            initial={{ width: 0 }}
            animate={progressInView ? { width: `${skill.level}%` } : { width: 0 }}
            transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
          </motion.div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text-animated">SKILLS & TECHNOLOGIES</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary rounded-full mx-auto"></div>
        </motion.div>

        {/* Skills Grid - 3 columns on desktop, responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const IconComponent = category.icon;
            return (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
                className="glass-panel p-8 rounded-2xl h-full"
              >
                {/* Category Icon */}
                <div className="text-center mb-6">
                  <IconComponent className="w-16 h-16 mx-auto gradient-text" />
                </div>

                {/* Category Title */}
                <h3 className="font-display text-xl font-bold gradient-text text-center mb-8 tracking-wide">
                  {category.title}
                </h3>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skillIndex}
                      skill={skill}
                      index={skillIndex}
                      categoryIndex={categoryIndex}
                      inView={inView}
                    />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

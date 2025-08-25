import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const About = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const education = [
    {
      year: 'Present',
      title: 'Bachelor of Technology',
      institution: 'University of Engineering and Management',
      grade: 'CGPA: 8.3'
    },
    {
      year: '2022',
      title: 'Higher Secondary (AISSCE)',
      institution: 'South Point High School',
      grade: '79%'
    },
    {
      year: '2020',
      title: 'Secondary (AISSE)',
      institution: 'South Point High School',
      grade: '94.6%'
    }
  ];

  return (
    <section id="about" className="section-padding bg-gradient-dark">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text-animated">ABOUT ME</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* About Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="glass-panel p-8 rounded-2xl">
              <p className="font-body text-xl text-white leading-relaxed mb-6">
                I'm a passionate AI Engineer and Full Stack Developer with expertise in 
                creating intelligent solutions that solve real-world problems.
              </p>

              <p className="font-body text-lg text-gray-300 leading-relaxed mb-6">
                Currently pursuing my Bachelor of Technology at the University of Engineering 
                and Management with a CGPA of 8.3. My journey in technology spans from deep 
                learning research to building scalable web applications.
              </p>

              <p className="font-body text-lg text-gray-300 leading-relaxed">
                I specialize in PyTorch for deep learning, computer vision with OpenCV, 
                and modern web development with Flutter and Java. My projects range from 
                medical AI systems to mobile applications that impact users' daily lives.
              </p>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="font-display text-2xl font-bold gradient-text text-center mb-8">
                EDUCATION & ACHIEVEMENTS
              </h3>

              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-purple to-primary-blue"></div>

                {/* Timeline Items */}
                <div className="space-y-8">
                  {education.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
                      className="relative pl-12"
                    >
                      {/* Timeline Dot */}
                      <div className="absolute left-2 top-2 w-4 h-4 bg-primary-purple rounded-full border-2 border-dark-primary"></div>

                      {/* Content */}
                      <div className="space-y-2">
                        <div className="font-mono text-xs tracking-wider uppercase text-gray-400">
                          {item.year}
                        </div>
                        <h4 className="font-accent text-lg font-semibold text-white">
                          {item.title}
                        </h4>
                        <p className="font-body text-sm text-gray-300">
                          {item.institution}
                        </p>
                        <span className="font-mono text-sm font-semibold gradient-text">
                          {item.grade}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Video, Smartphone, BarChart3, ExternalLink, Github } from 'lucide-react';


const Projects = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const projects = [
    {
      icon: Shield,
      title: 'COVID-19 Detection System',
      description: 'Advanced deep learning model using PyTorch and ResNet18 for classifying chest X-ray images into Normal, Viral Pneumonia, and COVID-19 categories with high accuracy.',
      technologies: ['PyTorch', 'ResNet18', 'Computer Vision', 'Medical AI'],
      demoLink: '#',
      githubLink: '#'
    },
    {
      icon: Video,
      title: 'Deepfake Video Detection',
      description: 'State-of-the-art YOLOv8 implementation for real-time deepfake detection in videos, analyzing frame-by-frame content to identify manipulated media with advanced accuracy.',
      technologies: ['YOLOv8', 'Ultralytics', 'Computer Vision', 'Video Processing'],
      demoLink: '#',
      githubLink: '#'
    },
    {
      icon: Smartphone,
      title: 'Smart Attendance App',
      description: 'Full-stack mobile application built with Flutter and Java featuring intuitive UI/UX design, real-time attendance tracking, and seamless user experience across platforms.',
      technologies: ['Flutter', 'Java', 'Android Studio', 'UI/UX Design'],
      demoLink: '#',
      githubLink: '#'
    },
    {
      icon: BarChart3,
      title: 'Bollywood Analytics Dashboard',
      description: 'Comprehensive data analysis platform using MySQL and advanced analytics to extract insights from Bollywood industry data with interactive visualizations and metrics.',
      technologies: ['MySQL', 'Data Analysis', 'Kaggle', 'Visualization'],
      demoLink: '#',
      githubLink: '#'
    }
  ];

  return (
    <section id="projects" className="section-padding bg-gradient-dark">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-4">
            <span className="gradient-text-animated">FEATURED PROJECTS</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary rounded-full mx-auto"></div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="glass-panel rounded-2xl overflow-hidden group hover:shadow-glow transition-all duration-500"
              >
                {/* Project Image/Icon */}
                <div className="relative h-48 bg-gradient-to-br from-primary-purple/10 to-primary-blue/10 flex items-center justify-center overflow-hidden">
                  <IconComponent className="w-24 h-24 gradient-text group-hover:scale-110 transition-transform duration-500" />

                  {/* Overlay Links */}
                  <div className="absolute inset-0 bg-dark-primary/80 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => window.open(project.githubLink, '_blank')}
                      className="glass-btn p-3 rounded-full hover:scale-110 transition-transform duration-300"
                    >
                      <Github className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => window.open(project.demoLink, '_blank')}
                      className="glass-btn p-3 rounded-full hover:scale-110 transition-transform duration-300"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-8">
                  <h3 className="font-display text-2xl font-bold gradient-text mb-4">
                    {project.title}
                  </h3>

                  <p className="font-body text-gray-300 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs font-mono bg-primary-purple/10 border border-primary-purple/20 rounded-lg text-gray-400 hover:text-white hover:border-primary-purple/40 transition-colors duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;

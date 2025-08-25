import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, ArrowDown, User } from 'lucide-react';

const Hero = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const handleDownloadResume = () => {
    // Create download link
    const link = document.createElement('a');
    link.href = '/api/resume';
    link.download = 'Reet_Das_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToProjects = () => {
    const section = document.getElementById('projects');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { number: '4+', label: 'AI Projects' },
    { number: '3', label: 'Certifications' },
    { number: '8.3', label: 'CGPA' }
  ];

  const skillTags = ['PyTorch', 'Computer Vision', 'Deep Learning', 'Flutter'];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding pt-32">
      <div className="container-custom">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-black leading-none mb-6">
                <span className="gradient-text-animated">REET DAS</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="font-accent text-xl md:text-2xl font-semibold tracking-widest uppercase gradient-text mb-8">
                AI Engineer & Full Stack Developer
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <p className="font-body text-lg text-gray-300 leading-relaxed max-w-md mx-auto lg:mx-0 mb-10">
                Crafting intelligent solutions with cutting-edge AI and deep learning. 
                Specialized in PyTorch, computer vision, and scalable web architectures 
                that bridge the gap between research and real-world applications.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"
            >
              <button
                onClick={scrollToProjects}
                className="glass-btn group"
              >
                <span>VIEW PORTFOLIO</span>
              </button>

              <button
                onClick={scrollToContact}
                className="glass-btn group"
              >
                <span>GET IN TOUCH</span>
              </button>

              <button
                onClick={handleDownloadResume}
                className="glass-btn group flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>RESUME</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="grid grid-cols-3 gap-8 max-w-md mx-auto lg:mx-0"
            >
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="font-display text-3xl md:text-4xl font-bold gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="font-accent text-xs tracking-wider uppercase text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="glass-panel p-8 rounded-2xl max-w-sm w-full animate-card-float">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-purple to-primary-blue flex items-center justify-center flex-shrink-0">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold gradient-text">
                    Reet Das
                  </h3>
                  <p className="text-gray-400 font-body">AI Engineer</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-2 h-2 bg-secondary-emerald rounded-full animate-gentle-pulse"></div>
                    <span className="text-sm text-gray-300">Available for work</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {skillTags.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-xs font-mono bg-primary-purple/10 border border-primary-purple/20 rounded-lg text-gray-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-gentle-bounce"
        >
          <div className="font-mono text-xs tracking-widest text-gray-400 uppercase">
            Scroll
          </div>
          <ArrowDown className="w-5 h-5 text-primary-purple" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

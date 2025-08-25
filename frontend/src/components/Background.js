import React from 'react';

const Background = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="relative w-full h-full">
        {/* Animated Orbs - Gentle floating only, NO rotation */}
        <div className="absolute top-[20%] left-[15%] w-32 h-32 lg:w-44 lg:h-44 rounded-full bg-gradient-to-br from-primary-purple to-secondary-pink blur-[80px] opacity-25 animate-gentle-float" 
             style={{ animationDelay: '0s' }} />

        <div className="absolute top-[60%] right-[20%] w-28 h-28 lg:w-36 lg:h-36 rounded-full bg-gradient-to-br from-primary-blue to-primary-cyan blur-[80px] opacity-25 animate-gentle-float" 
             style={{ animationDelay: '-7s' }} />

        <div className="absolute bottom-[30%] left-[50%] w-24 h-24 lg:w-32 lg:h-32 rounded-full bg-gradient-to-br from-secondary-purple to-primary-purple blur-[80px] opacity-25 animate-gentle-float" 
             style={{ animationDelay: '-14s' }} />

        <div className="absolute top-[40%] right-[50%] w-20 h-20 lg:w-28 lg:h-28 rounded-full bg-gradient-to-br from-secondary-blue to-primary-blue blur-[80px] opacity-25 animate-gentle-float" 
             style={{ animationDelay: '-10s' }} />

        <div className="absolute bottom-[50%] left-[30%] w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-primary-cyan to-secondary-blue blur-[80px] opacity-25 animate-gentle-float" 
             style={{ animationDelay: '-5s' }} />
      </div>
    </div>
  );
};

export default Background;

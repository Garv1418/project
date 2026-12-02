import React from 'react';
import { motion } from 'framer-motion';

const Logo: React.FC = () => {
  return (
    <motion.div
      className="relative group cursor-pointer"
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#07748C" />
            <stop offset="100%" stopColor="#0F5FD9" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Neural network connections */}
        <motion.path
          d="M10 15 L25 30 M25 30 L40 15 M25 30 L30 45 M30 45 L15 50 M30 45 L45 50"
          stroke="url(#logoGradient)"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
          animate={{
            strokeDasharray: ["0 100", "100 0"],
            opacity: [0.6, 1, 0.6]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* G letter */}
        <motion.path
          d="M15 20 C15 15, 20 10, 28 10 C35 10, 40 15, 40 20 L40 25 L30 25 M15 20 L15 35 C15 40, 20 45, 28 45 C35 45, 40 40, 40 35 L40 30"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          filter="url(#glow)"
          animate={{
            strokeDasharray: ["0 200", "200 0"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 1
          }}
        />
        
        {/* S letter */}
        <motion.path
          d="M45 20 C45 15, 40 10, 32 10 C25 10, 20 15, 20 20 C20 25, 25 25, 32 25 C40 25, 45 25, 45 30 C45 35, 40 40, 32 40 C25 40, 20 35, 20 30"
          stroke="url(#logoGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          filter="url(#glow)"
          animate={{
            strokeDasharray: ["0 200", "200 0"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 1,
            delay: 0.5
          }}
        />
        
        {/* Data nodes */}
        <motion.circle cx="15" cy="15" r="2" fill="url(#logoGradient)" filter="url(#glow)" 
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0 }}
        />
        <motion.circle cx="45" cy="15" r="2" fill="url(#logoGradient)" filter="url(#glow)"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        />
        <motion.circle cx="30" cy="30" r="2" fill="url(#logoGradient)" filter="url(#glow)"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        />
        <motion.circle cx="15" cy="45" r="2" fill="url(#logoGradient)" filter="url(#glow)"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        />
        <motion.circle cx="45" cy="45" r="2" fill="url(#logoGradient)" filter="url(#glow)"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, delay: 2 }}
        />
      </svg>
    </motion.div>
  );
};

export default Logo;
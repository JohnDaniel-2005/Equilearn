import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, Ear, Users, User, Volume2, Subtitles, Hand, Mic } from 'lucide-react';
import useVoiceCommands from '../hooks/useVoiceCommands';

const AccessibilitySelector = ({ onSelect }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const { isListening, startListening, speak } = useVoiceCommands(false);
  const [voiceEnabled, setVoiceEnabled] = useState(false);

  const options = [
    {
      id: 'visually-impaired',
      title: 'Visually Impaired',
      description: 'Voice commands, text-to-speech, and audio navigation',
      icon: Eye,
      color: 'from-blue-500 to-blue-700',
      features: ['Voice Commands', 'Text-to-Speech', 'Audio Cues', 'Keyboard Navigation']
    },
    {
      id: 'hearing-impaired',
      title: 'Hearing Impaired',
      description: 'Sign language avatar, subtitles, and visual indicators',
      icon: Ear,
      color: 'from-green-500 to-green-700',
      features: ['Sign Language Avatar', 'Live Subtitles', 'Visual Alerts', 'Text Transcripts']
    },
    {
      id: 'tutor-volunteer',
      title: 'Tutor / Volunteer',
      description: 'Full accessibility tools to help all learners',
      icon: Users,
      color: 'from-purple-500 to-purple-700',
      features: ['All Accessibility Tools', 'Student Analytics', 'Multi-modal Support', 'Teaching Aids']
    },
    {
      id: 'general',
      title: 'General User',
      description: 'Standard interface with optional accessibility features',
      icon: User,
      color: 'from-gray-500 to-gray-700',
      features: ['Standard Interface', 'Optional Accessibility', 'Clean Design', 'Fast Performance']
    }
  ];

  const handleSelect = async (option) => {
    setSelectedOption(option.id);
    setIsAnimating(true);
    
    // Announce selection for screen readers
    const announcement = `Selected ${option.title}. ${option.description}. Getting started with your personalized learning experience.`;
    speak(announcement);
    
    // Simulate loading and then proceed
    setTimeout(() => {
      onSelect(option);
    }, 2000);
  };

  // Voice command setup
  useEffect(() => {
    if (voiceEnabled) {
      speak('Voice commands activated. You can say: select visually impaired, select hearing impaired, select tutor, or select general user');
    }
  }, [voiceEnabled, speak]);

  // Auto-announce page load
  useEffect(() => {
    setTimeout(() => {
      speak('Welcome to EquiLearn accessibility setup. Please select your accessibility preference. Press any key to enable voice commands.');
    }, 1000);
  }, [speak]);

  // Enable voice commands on any key press
  useEffect(() => {
    const handleKeyPress = () => {
      if (!voiceEnabled) {
        setVoiceEnabled(true);
        startListening();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [voiceEnabled, startListening]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4">
      {/* Voice Command Indicator */}
      {isListening && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-full flex items-center space-x-2"
        >
          <Mic className="animate-pulse" size={16} />
          <span className="text-sm font-medium">Voice Commands Active</span>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-4xl w-full"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              EquiLearn
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Choose your accessibility preference to get started with personalized learning
          </p>
          
          {/* Accessibility Icons */}
          <div className="flex justify-center space-x-6 mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="text-blue-400"
            >
              <Volume2 size={32} />
            </motion.div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-green-400"
            >
              <Subtitles size={32} />
            </motion.div>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-purple-400"
            >
              <Hand size={32} />
            </motion.div>
          </div>
        </motion.div>

        {/* Options Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {options.map((option, index) => {
            const Icon = option.icon;
            const isSelected = selectedOption === option.id;
            
            return (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-300 ${
                  isSelected ? 'ring-4 ring-white/50' : ''
                }`}
                onClick={() => !isAnimating && handleSelect(option)}
                role="button"
                tabIndex={0}
                aria-label={`Select ${option.title}: ${option.description}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    !isAnimating && handleSelect(option);
                  }
                }}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${option.color} opacity-90`} />
                
                {/* Glass Effect */}
                <div className="absolute inset-0 bg-white/10 backdrop-blur-sm" />
                
                {/* Content */}
                <div className="relative p-8 text-white">
                  {/* Icon */}
                  <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6 mx-auto">
                    <Icon size={32} />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-center mb-3">
                    {option.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-center text-white/90 mb-6">
                    {option.description}
                  </p>
                  
                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {option.features.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (index * 0.1) + (idx * 0.05) }}
                        className="flex items-center text-sm text-white/80"
                      >
                        <div className="w-2 h-2 bg-white/60 rounded-full mr-3" />
                        {feature}
                      </motion.div>
                    ))}
                  </div>
                  
                  {/* Get Started Button */}
                  <div className="text-center">
                    <div className="bg-white/20 hover:bg-white/30 transition-colors duration-300 px-6 py-2 rounded-full">
                      <span className="text-white font-semibold">Get Started</span>
                    </div>
                  </div>
                  
                  {/* Loading Animation */}
                  {isSelected && isAnimating && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 bg-black/50 flex items-center justify-center"
                    >
                      <div className="text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full mx-auto mb-4"
                        />
                        <p className="text-white font-medium">Getting Started...</p>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
        
        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12 text-gray-400"
        >
          <p className="text-sm">
            You can change these settings anytime in your dashboard
          </p>
          <p className="text-xs mt-2">
            Press any key to activate voice commands • Tab to navigate • Enter to select
          </p>
          {voiceEnabled && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs mt-2 text-green-400"
            >
              🎤 Voice commands: "select visually impaired", "select hearing impaired", "select tutor", "select general"
            </motion.p>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AccessibilitySelector;
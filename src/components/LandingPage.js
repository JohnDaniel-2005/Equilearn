import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  Eye, Ear, Users, Brain, Zap, Heart, 
  Play, ArrowRight, Star, Globe, Shield,
  Volume2, Hand, Mic, User
} from 'lucide-react';
import useVoiceCommands from '../hooks/useVoiceCommands';

const LandingPage = ({ onNavigate, accessibilityMode }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, -50]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const { isListening, speak } = useVoiceCommands(
    accessibilityMode === 'visually-impaired', 
    onNavigate
  );
  
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Adaptive AI that personalizes content based on your accessibility needs',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Hand,
      title: 'Sign Language Avatar',
      description: 'Real-time 3D avatar translating speech and text to sign language',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Volume2,
      title: 'Voice Navigation',
      description: 'Complete voice control for hands-free navigation and interaction',
      color: 'from-purple-500 to-violet-500'
    },
    {
      icon: Users,
      title: 'Inclusive Community',
      description: 'Connect with learners, tutors, and volunteers in an accessible space',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Visually Impaired Student',
      content: 'EquiLearn\'s voice commands changed how I learn online. Finally, education that adapts to me!',
      rating: 5
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Hearing Impaired Learner',
      content: 'The sign language avatar is incredible. It\'s like having a personal interpreter for every lesson.',
      rating: 5
    },
    {
      name: 'Dr. Emily Watson',
      role: 'Accessibility Educator',
      content: 'This platform sets a new standard for inclusive education. Every institution should adopt this.',
      rating: 5
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  useEffect(() => {
    // Announce page load for screen readers
    const modeText = accessibilityMode === 'visually-impaired' 
      ? 'Voice commands are active. You can navigate by voice or use the Get Started button.' 
      : 'Press Ctrl+Shift+V to activate voice commands or click Get Started to continue.';
    
    speak(`Welcome to EquiLearn. Your accessibility preferences have been configured. ${modeText}`);
  }, [speak, accessibilityMode]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Voice Command Indicator */}
      {isListening && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed top-4 right-4 z-50 bg-green-500 text-white px-4 py-2 rounded-full flex items-center space-x-2"
        >
          <Mic className="animate-pulse" size={16} />
          <span className="text-sm font-medium">Listening...</span>
        </motion.div>
      )}

      {/* Accessibility Mode Indicator */}
      {accessibilityMode && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed top-4 left-4 z-50 glass rounded-full px-4 py-2 flex items-center space-x-2"
        >
          {accessibilityMode === 'visually-impaired' && <Volume2 size={16} className="text-blue-400" />}
          {accessibilityMode === 'hearing-impaired' && <Hand size={16} className="text-green-400" />}
          {accessibilityMode === 'tutor-volunteer' && <Users size={16} className="text-purple-400" />}
          {accessibilityMode === 'general' && <User size={16} className="text-gray-400" />}
          <span className="text-white text-sm font-medium">
            {accessibilityMode === 'visually-impaired' && 'Voice Mode'}
            {accessibilityMode === 'hearing-impaired' && 'Visual Mode'}
            {accessibilityMode === 'tutor-volunteer' && 'Full Access'}
            {accessibilityMode === 'general' && 'Standard Mode'}
          </span>
        </motion.div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        {/* Animated Background Elements */}
        <motion.div
          style={{ y: y1 }}
          className="absolute inset-0 opacity-20"
        >
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
        </motion.div>

        <div className="relative z-10 text-center max-w-6xl mx-auto">
          {/* Main Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
              Learn Without
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Barriers
              </span>
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            AI-powered inclusive education platform that adapts to every learner's accessibility needs.
            Empowering visually and hearing-impaired students through technology.
          </motion.p>

          {/* Feature Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex justify-center space-x-8 mb-12"
          >
            {[
              { icon: Eye, label: 'Visual Accessibility' },
              { icon: Ear, label: 'Hearing Accessibility' },
              { icon: Brain, label: 'AI-Powered' },
              { icon: Heart, label: 'Inclusive Community' }
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center text-white/80 hover:text-white transition-colors"
              >
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-2 border border-white/20">
                  <item.icon size={24} />
                </div>
                <span className="text-sm font-medium">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('login')}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Get Started</span>
              <ArrowRight size={20} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center space-x-2 hover:bg-white/20 transition-all duration-300"
            >
              <Play size={20} />
              <span>Watch Demo</span>
            </motion.button>
          </motion.div>

          {/* Voice Command Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 text-gray-400 text-sm"
          >
            <p>💡 Try voice commands: "go to login page" or press Ctrl+Shift+V</p>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 relative">
        <motion.div
          style={{ y: y2 }}
          className="absolute inset-0 opacity-10"
        >
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl" />
        </motion.div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Powered by <span className="gradient-text">Innovation</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Cutting-edge accessibility features designed to create an inclusive learning environment for everyone
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="floating-card"
              >
                <div className="glass rounded-2xl p-8 h-full border border-white/10 hover:border-white/20 transition-all duration-300">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 mx-auto`}>
                    <feature.icon size={28} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4 text-center">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 text-center leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-16"
          >
            Transforming Lives Through <span className="gradient-text">Accessibility</span>
          </motion.h2>

          <motion.div
            key={currentTestimonial}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass rounded-3xl p-12 border border-white/10"
          >
            <div className="flex justify-center mb-6">
              {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                <Star key={i} size={24} className="text-yellow-400 fill-current" />
              ))}
            </div>
            
            <blockquote className="text-2xl text-white mb-8 leading-relaxed">
              "{testimonials[currentTestimonial].content}"
            </blockquote>
            
            <div className="text-center">
              <p className="text-lg font-semibold text-white">
                {testimonials[currentTestimonial].name}
              </p>
              <p className="text-gray-400">
                {testimonials[currentTestimonial].role}
              </p>
            </div>
          </motion.div>

          {/* Testimonial Indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? 'bg-blue-500' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="glass rounded-3xl p-12 border border-white/10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your <span className="gradient-text">Inclusive Journey</span>?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of learners who have discovered barrier-free education with EquiLearn
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('login')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Zap size={20} />
                <span>Start Learning Now</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('/login')}
                className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300"
              >
                Sign In
              </motion.button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center items-center space-x-6 mb-8">
            <Globe className="text-blue-400" size={24} />
            <Shield className="text-green-400" size={24} />
            <Heart className="text-pink-400" size={24} />
          </div>
          
          <p className="text-gray-400 mb-4">
            © 2024 EquiLearn. Making education accessible for everyone.
          </p>
          
          <div className="flex justify-center space-x-6 text-sm text-gray-500">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
            <button className="hover:text-white transition-colors">Accessibility Statement</button>
            <button className="hover:text-white transition-colors">Contact Us</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
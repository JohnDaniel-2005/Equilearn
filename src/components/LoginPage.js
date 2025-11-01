import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, Lock, Eye, EyeOff, ArrowRight, 
  Volume2, Subtitles, Hand, Mic, User,
  AlertCircle, CheckCircle
} from 'lucide-react';
import useVoiceCommands from '../hooks/useVoiceCommands';

const LoginPage = ({ onNavigate, accessibilityMode }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);
  
  const { isListening, speak } = useVoiceCommands(
    accessibilityMode === 'visually-impaired',
    onNavigate
  );



  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Demo login - accept any email/password for hackathon demo
    if (!formData.email || !formData.password) {
      speak('Please enter both email and password');
      return;
    }
    
    setIsLoading(true);
    speak('Signing you in...');
    
    // Simulate login process
    setTimeout(() => {
      setIsLoading(false);
      speak('Login successful. Redirecting to dashboard.');
      onNavigate('dashboard');
    }, 1500);
  };

  // Handle input changes
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    
    // Announce field changes for screen readers
    if (accessibilityMode === 'visually-impaired') {
      speak(`${field} field updated`);
    }
  };

  // Announce page load
  useEffect(() => {
    const announcement = `Login page loaded. ${
      accessibilityMode === 'visually-impaired' 
        ? 'Voice commands are active. You can navigate using voice or keyboard.' 
        : 'Use Tab to navigate between fields.'
    }`;
    speak(announcement);
  }, [accessibilityMode, speak]);

  // Accessibility mode indicators
  const getAccessibilityIndicator = () => {
    switch (accessibilityMode) {
      case 'visually-impaired':
        return { icon: Volume2, text: 'Voice Navigation Active', color: 'text-blue-400' };
      case 'hearing-impaired':
        return { icon: Subtitles, text: 'Visual Mode Active', color: 'text-green-400' };
      case 'tutor-volunteer':
        return { icon: Hand, text: 'Full Accessibility Mode', color: 'text-purple-400' };
      default:
        return { icon: User, text: 'Standard Mode', color: 'text-gray-400' };
    }
  };

  const accessibilityIndicator = getAccessibilityIndicator();
  const AccessibilityIcon = accessibilityIndicator.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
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
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="fixed top-4 left-4 z-50 glass rounded-full px-4 py-2 flex items-center space-x-2"
      >
        <AccessibilityIcon size={16} className={accessibilityIndicator.color} />
        <span className="text-white text-sm font-medium">
          {accessibilityIndicator.text}
        </span>
      </motion.div>

      <div className="w-full max-w-md">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.h1
            className="text-4xl font-bold text-white mb-2"
            whileHover={{ scale: 1.05 }}
          >
            Welcome Back
          </motion.h1>
          <p className="text-gray-300 mb-2">
            Sign in to continue your learning journey
          </p>
          <p className="text-sm text-blue-400">
            💡 Demo: Use any email and password to continue
          </p>
        </motion.div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-8 border border-white/10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label 
                htmlFor="email" 
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  onFocus={() => {
                    setFocusedField('email');
                    speak('Email field focused');
                  }}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.email 
                      ? 'border-red-500 focus:ring-red-500/50' 
                      : 'border-white/20 focus:ring-blue-500/50 focus:border-blue-500/50'
                  } ${focusedField === 'email' ? 'voice-active' : ''}`}
                  placeholder="demo@equilearn.com"
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                  </div>
                )}
              </div>
              {errors.email && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  id="email-error"
                  className="mt-2 text-sm text-red-400 flex items-center"
                >
                  <AlertCircle size={16} className="mr-1" />
                  {errors.email}
                </motion.p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label 
                htmlFor="password" 
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <motion.input
                  whileFocus={{ scale: 1.02 }}
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  onFocus={() => {
                    setFocusedField('password');
                    speak('Password field focused');
                  }}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full pl-10 pr-12 py-3 bg-white/5 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 transition-all duration-300 ${
                    errors.password 
                      ? 'border-red-500 focus:ring-red-500/50' 
                      : 'border-white/20 focus:ring-blue-500/50 focus:border-blue-500/50'
                  } ${focusedField === 'password' ? 'voice-active' : ''}`}
                  placeholder="demo123"
                  aria-describedby={errors.password ? 'password-error' : undefined}
                />
                <button
                  type="button"
                  onClick={() => {
                    setShowPassword(!showPassword);
                    speak(showPassword ? 'Password hidden' : 'Password visible');
                  }}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <motion.p
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  id="password-error"
                  className="mt-2 text-sm text-red-400 flex items-center"
                >
                  <AlertCircle size={16} className="mr-1" />
                  {errors.password}
                </motion.p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-blue-600 bg-white/5 border-white/20 rounded focus:ring-blue-500 focus:ring-2"
                />
                <span className="ml-2 text-sm text-gray-300">Remember me</span>
              </label>
              <button
                type="button"
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                onClick={() => speak('Forgot password link clicked')}
              >
                Forgot password?
              </button>
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-all duration-300 flex items-center justify-center space-x-2 ${
                isLoading
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {isLoading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-white/20"></div>
            <span className="px-4 text-sm text-gray-400">or</span>
            <div className="flex-1 border-t border-white/20"></div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-gray-300">
              Don't have an account?{' '}
              <button
                onClick={() => {
                  speak('Navigating to sign up page');
                  onNavigate('signup');
                }}
                className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
              >
                Sign up here
              </button>
            </p>
          </div>

          {/* Accessibility Help */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg"
          >
            <div className="flex items-start space-x-3">
              <CheckCircle className="text-blue-400 mt-0.5" size={16} />
              <div className="text-sm text-blue-300">
                <p className="font-medium mb-1">Accessibility Features Active</p>
                <ul className="text-xs space-y-1 text-blue-200">
                  <li>• Press Tab to navigate between fields</li>
                  <li>• Press Ctrl+Shift+V for voice commands</li>
                  <li>• Screen reader compatible</li>
                  {accessibilityMode === 'hearing-impaired' && (
                    <li>• Visual feedback enabled</li>
                  )}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-6"
        >
          <button
            onClick={() => onNavigate('landing')}
            className="text-gray-400 hover:text-white transition-colors text-sm"
          >
            ← Back to Home
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
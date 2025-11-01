import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Users, Bot, BarChart3, Settings, 
  Play, Award, 
  Mic, Bell, Search,
  ChevronRight, Clock, Star
} from 'lucide-react';
import useVoiceCommands from '../hooks/useVoiceCommands';
import AIAvatar from './AIAvatar';

const Dashboard = ({ accessibilityMode, onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [avatarText, setAvatarText] = useState('');
  const [isAvatarActive, setIsAvatarActive] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const { isListening, startListening, stopListening, speak } = useVoiceCommands(
    accessibilityMode === 'visually-impaired',
    onNavigate
  );

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Announce dashboard load
  useEffect(() => {
    const welcomeMessage = `Welcome to your EquiLearn dashboard. Current time is ${currentTime.toLocaleTimeString()}. You have 3 active courses and 2 new messages.`;
    speak(welcomeMessage);
  }, [speak, currentTime]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'avatar', label: 'AI Avatar', icon: Bot },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const recentCourses = [
    { 
      id: 1, 
      title: 'Introduction to Web Development', 
      progress: 75, 
      nextLesson: 'CSS Flexbox',
      instructor: 'Dr. Sarah Johnson',
      duration: '2h 30m'
    },
    { 
      id: 2, 
      title: 'Digital Marketing Fundamentals', 
      progress: 45, 
      nextLesson: 'Social Media Strategy',
      instructor: 'Mark Thompson',
      duration: '1h 45m'
    },
    { 
      id: 3, 
      title: 'Data Science with Python', 
      progress: 30, 
      nextLesson: 'Pandas Basics',
      instructor: 'Prof. Lisa Chen',
      duration: '3h 15m'
    }
  ];

  const upcomingEvents = [
    { 
      id: 1, 
      title: 'Live Q&A: Web Development', 
      time: '2:00 PM', 
      date: 'Today',
      type: 'live'
    },
    { 
      id: 2, 
      title: 'Community Study Group', 
      time: '4:30 PM', 
      date: 'Tomorrow',
      type: 'community'
    },
    { 
      id: 3, 
      title: 'Assignment Due: Python Project', 
      time: '11:59 PM', 
      date: 'Friday',
      type: 'assignment'
    }
  ];

  const achievements = [
    { id: 1, title: 'First Course Completed', icon: '🎓', earned: true },
    { id: 2, title: 'Community Helper', icon: '🤝', earned: true },
    { id: 3, title: 'Week Streak', icon: '🔥', earned: false },
    { id: 4, title: 'Perfect Quiz Score', icon: '⭐', earned: true }
  ];

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    const tab = tabs.find(t => t.id === tabId);
    speak(`Switched to ${tab.label} tab`);
  };

  const testAvatar = () => {
    const testMessages = [
      'Hello! Welcome to EquiLearn',
      'Thank you for using our platform',
      'How are you today?',
      'Let me help you learn',
      'Please ask me any question',
      'I understand sign language',
      'Good job on your progress',
      'You are doing great',
      'Welcome to the community',
      'Happy learning!'
    ];
    
    const randomMessage = testMessages[Math.floor(Math.random() * testMessages.length)];
    setAvatarText(randomMessage);
    setIsAvatarActive(true);
    speak(`Avatar test: ${randomMessage}`);
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              Good {currentTime.getHours() < 12 ? 'Morning' : currentTime.getHours() < 18 ? 'Afternoon' : 'Evening'}! 👋
            </h2>
            <p className="text-gray-300">Ready to continue your learning journey?</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Current Time</p>
            <p className="text-lg font-semibold text-white">
              {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
        
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Courses', value: '3', icon: BookOpen, color: 'text-blue-400' },
            { label: 'Hours Learned', value: '24.5', icon: Clock, color: 'text-green-400' },
            { label: 'Community Points', value: '156', icon: Star, color: 'text-yellow-400' },
            { label: 'Achievements', value: '8', icon: Award, color: 'text-purple-400' }
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 rounded-lg p-4 text-center"
            >
              <stat.icon className={`${stat.color} mx-auto mb-2`} size={24} />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Courses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass rounded-2xl p-6 border border-white/10"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Continue Learning</h3>
          <button 
            onClick={() => handleTabChange('courses')}
            className="text-blue-400 hover:text-blue-300 text-sm flex items-center"
          >
            View All <ChevronRight size={16} />
          </button>
        </div>
        
        <div className="space-y-4">
          {recentCourses.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/5 rounded-lg p-4 cursor-pointer hover:bg-white/10 transition-all duration-300"
              onClick={() => speak(`Opening ${course.title}`)}
            >
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold text-white">{course.title}</h4>
                <span className="text-xs text-gray-400">{course.duration}</span>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-gray-300">Next: {course.nextLesson}</p>
                <span className="text-sm text-blue-400">{course.progress}%</span>
              </div>
              
              <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${course.progress}%` }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                />
              </div>
              
              <p className="text-xs text-gray-400">by {course.instructor}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Upcoming Events & Achievements */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6 border border-white/10"
        >
          <h3 className="text-xl font-bold text-white mb-6">Upcoming Events</h3>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                className="flex items-center space-x-4 p-3 bg-white/5 rounded-lg"
              >
                <div className={`w-3 h-3 rounded-full ${
                  event.type === 'live' ? 'bg-red-500' :
                  event.type === 'community' ? 'bg-green-500' : 'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">{event.title}</p>
                  <p className="text-gray-400 text-xs">{event.date} at {event.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-6 border border-white/10"
        >
          <h3 className="text-xl font-bold text-white mb-6">Achievements</h3>
          <div className="grid grid-cols-2 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`p-4 rounded-lg text-center ${
                  achievement.earned 
                    ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30' 
                    : 'bg-white/5 border border-white/10'
                }`}
              >
                <div className="text-2xl mb-2">{achievement.icon}</div>
                <p className={`text-xs font-medium ${
                  achievement.earned ? 'text-yellow-300' : 'text-gray-400'
                }`}>
                  {achievement.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );

  const renderAvatarTab = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="glass rounded-2xl p-6 border border-white/10">
        <h3 className="text-xl font-bold text-white mb-4">AI Sign Language Avatar</h3>
        <p className="text-gray-300 mb-6">
          Interact with our AI avatar that translates speech and text into sign language in real-time.
        </p>
        
        <AIAvatar 
          text={avatarText} 
          isActive={isAvatarActive} 
          enableSpeechInput={true}
        />
        
        {/* Text Input for Avatar */}
        <div className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Type text to convert to sign language:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type your message here..."
                className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    setAvatarText(e.target.value);
                    setIsAvatarActive(true);
                    speak(`Converting to sign language: ${e.target.value}`);
                    e.target.value = '';
                  }
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  const input = e.target.parentElement.querySelector('input');
                  if (input.value.trim()) {
                    setAvatarText(input.value);
                    setIsAvatarActive(true);
                    speak(`Converting to sign language: ${input.value}`);
                    input.value = '';
                  }
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold"
              >
                Convert
              </motion.button>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={testAvatar}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2"
            >
              <Play size={20} />
              <span>Random Test</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setAvatarText('');
                setIsAvatarActive(false);
                speak('Avatar cleared');
              }}
              className="bg-white/10 border border-white/20 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Clear
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <header className="glass border-b border-white/10 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-xl font-bold text-white">EquiLearn</span>
            </motion.div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search courses, community, or ask AI..."
                  className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              {/* Voice Command Toggle */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={isListening ? stopListening : startListening}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  isListening 
                    ? 'bg-green-500 text-white' 
                    : 'bg-white/10 text-gray-400 hover:text-white'
                }`}
                title="Toggle Voice Commands"
              >
                <Mic size={20} />
              </motion.button>

              {/* Notifications */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 bg-white/10 rounded-lg text-gray-400 hover:text-white transition-colors relative"
              >
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </motion.button>

              {/* Profile */}
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-semibold">U</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-64 flex-shrink-0"
          >
            <nav className="glass rounded-2xl p-6 border border-white/10 sticky top-24">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <motion.button
                      key={tab.id}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTabChange(tab.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                          : 'text-gray-300 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{tab.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </nav>
          </motion.div>

          {/* Main Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'avatar' && renderAvatarTab()}
              {activeTab === 'courses' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-2xl p-6 border border-white/10"
                >
                  <h3 className="text-xl font-bold text-white mb-4">My Courses</h3>
                  <p className="text-gray-300">Course management interface coming soon...</p>
                </motion.div>
              )}
              {activeTab === 'community' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-2xl p-6 border border-white/10"
                >
                  <h3 className="text-xl font-bold text-white mb-4">Community Hub</h3>
                  <p className="text-gray-300">Community features coming soon...</p>
                </motion.div>
              )}
              {activeTab === 'settings' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="glass rounded-2xl p-6 border border-white/10"
                >
                  <h3 className="text-xl font-bold text-white mb-4">Accessibility Settings</h3>
                  <p className="text-gray-300">Settings panel coming soon...</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
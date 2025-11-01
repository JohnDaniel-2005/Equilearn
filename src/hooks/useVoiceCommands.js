import { useState, useEffect, useCallback } from 'react';

const useVoiceCommands = (isVisuallyImpaired = false, onNavigate = null) => {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [isSupported, setIsSupported] = useState(false);

  // Text-to-Speech function
  const speak = useCallback((text, options = {}) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = options.rate || 0.9;
      utterance.pitch = options.pitch || 1;
      utterance.volume = options.volume || 1;
      utterance.lang = options.lang || 'en-US';
      
      window.speechSynthesis.cancel(); // Cancel any ongoing speech
      window.speechSynthesis.speak(utterance);
    }
  }, []);

  // Stop listening function
  const stopListening = useCallback(() => {
    if (recognition && isListening) {
      setIsListening(false);
      recognition.stop();
    }
  }, [recognition, isListening]);

  // Voice command handlers
  const commandHandlers = useCallback(() => ({
    'go to landing page': () => {
      speak('Navigating to landing page');
      if (onNavigate) {
        onNavigate('landing');
      } else {
        window.location.href = '/';
      }
    },
    'go to login page': () => {
      speak('Navigating to login page');
      if (onNavigate) {
        onNavigate('login');
      } else {
        window.location.href = '/login';
      }
    },
    'go to dashboard': () => {
      speak('Navigating to dashboard');
      if (onNavigate) {
        onNavigate('dashboard');
      } else {
        window.location.href = '/dashboard';
      }
    },
    'go to courses': () => {
      speak('Opening courses section');
      if (onNavigate) {
        onNavigate('dashboard');
        setTimeout(() => speak('Courses section opened'), 1000);
      }
    },
    'go to community': () => {
      speak('Opening community section');
      if (onNavigate) {
        onNavigate('dashboard');
        setTimeout(() => speak('Community section opened'), 1000);
      }
    },
    'go home': () => {
      speak('Going to home page');
      if (onNavigate) {
        onNavigate('landing');
      }
    },
    'help': () => {
      speak('Available commands: go to landing page, go to login page, go to dashboard, go to courses, go to community, go home, read page, stop listening');
    },
    'read page': () => {
      const pageContent = document.body.innerText;
      const summary = pageContent.substring(0, 300) + '...';
      speak(`Page content: ${summary}`);
    },
    'stop listening': () => {
      stopListening();
      speak('Voice commands disabled');
    }
  }), [speak, stopListening, onNavigate]);

  // Initialize speech recognition
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event) => {
        const command = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
        console.log('Voice command:', command);
        
        const handlers = commandHandlers();
        
        // Find matching command
        const matchedCommand = Object.keys(handlers).find(cmd => 
          command.includes(cmd) || cmd.includes(command)
        );
        
        if (matchedCommand) {
          handlers[matchedCommand]();
        } else {
          speak('Command not recognized. Say help for available commands.');
        }
      };

      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech') {
          speak('No speech detected. Please try again.');
        }
      };

      recognitionInstance.onend = () => {
        if (isListening) {
          recognitionInstance.start(); // Restart if still listening
        }
      };

      setRecognition(recognitionInstance);
      setIsSupported(true);
    } else {
      setIsSupported(false);
    }
  }, [isListening, commandHandlers, speak]);

  // Start listening
  const startListening = useCallback(() => {
    if (recognition && !isListening) {
      setIsListening(true);
      recognition.start();
      speak('Voice commands activated. Say help for available commands.');
    }
  }, [recognition, isListening, speak]);



  // Auto-enable for visually impaired users
  useEffect(() => {
    if (isVisuallyImpaired && isSupported) {
      const timer = setTimeout(() => {
        startListening();
      }, 2000); // Start after 2 seconds
      
      return () => clearTimeout(timer);
    }
  }, [isVisuallyImpaired, isSupported, startListening]);

  // Keyboard shortcut (Ctrl + Shift + V)
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.ctrlKey && event.shiftKey && event.key === 'V') {
        event.preventDefault();
        if (isListening) {
          stopListening();
        } else {
          startListening();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isListening, startListening, stopListening]);

  return {
    isListening,
    isSupported,
    startListening,
    stopListening,
    speak
  };
};

export default useVoiceCommands;
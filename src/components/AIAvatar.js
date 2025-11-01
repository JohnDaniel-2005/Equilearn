import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere } from '@react-three/drei';
import { motion } from 'framer-motion';

// Cartoon-style 3D Avatar Component
function Avatar({ isAnimating, currentGesture, gestureType }) {
  const meshRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftHandRef = useRef();
  const rightHandRef = useRef();
  const headRef = useRef();
  const bodyRef = useRef();
  const [colorShift, setColorShift] = useState(0);

  // Cartoon-style bright colors
  const skinColor = "#FFB366"; // Warm cartoon skin tone
  const hairColor = "#4A90E2"; // Bright blue hair
  const clothingColor = "#FF6B9D"; // Pink clothing
  const accentColor = "#50E3C2"; // Teal accents

  // Sign language gesture positions with realistic hand movements
  const getGesturePositions = (type) => {
    switch (type) {
      case 'hello':
        return {
          leftArm: [-0.3, 0.2, 0.8],
          rightArm: [0.3, 0.2, -0.8],
          leftHand: [0, 0, 0.3],
          rightHand: [0, 0, -0.3],
          head: [0, Math.sin(Date.now() * 0.003) * 0.1, 0]
        };
      case 'thank you':
        return {
          leftArm: [-0.5, 0.3, 0.6],
          rightArm: [0.5, 0.3, -0.6],
          leftHand: [0.2, 0, 0],
          rightHand: [-0.2, 0, 0],
          head: [Math.sin(Date.now() * 0.002) * 0.15, 0, 0]
        };
      case 'help':
        return {
          leftArm: [-0.2, 0.5, 1.2],
          rightArm: [0.2, 0.5, -0.4],
          leftHand: [0, 0.3, 0],
          rightHand: [0, 0.3, 0],
          head: [0, 0, Math.sin(Date.now() * 0.004) * 0.1]
        };
      case 'learn':
        return {
          leftArm: [-0.4, 0.4, 0.5],
          rightArm: [0.4, 0.4, -0.5],
          leftHand: [0.1, 0.2, 0.1],
          rightHand: [-0.1, 0.2, -0.1],
          head: [0, Math.sin(Date.now() * 0.003) * 0.12, 0]
        };
      case 'yes':
        return {
          leftArm: [0, 0, 0.2],
          rightArm: [0, 0, -0.2],
          leftHand: [0, 0, 0],
          rightHand: [0, 0, 0],
          head: [Math.sin(Date.now() * 0.006) * 0.4, 0, 0]
        };
      case 'no':
        return {
          leftArm: [0, 0, 0.2],
          rightArm: [0, 0, -0.2],
          leftHand: [0, 0, 0],
          rightHand: [0, 0, 0],
          head: [0, Math.sin(Date.now() * 0.006) * 0.5, 0]
        };
      default:
        return {
          leftArm: [0, 0, isAnimating ? 0.3 : 0.1],
          rightArm: [0, 0, isAnimating ? -0.3 : -0.1],
          leftHand: [0, 0, 0],
          rightHand: [0, 0, 0],
          head: [0, 0, 0]
        };
    }
  };

  useFrame((state) => {
    if (meshRef.current) {
      // Bouncy cartoon breathing animation
      meshRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.08;
      meshRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 2 + 0.5) * 0.03;
      
      // Color shifting animation when active
      if (isAnimating) {
        setColorShift((prev) => (prev + 2) % 360);
        meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 3) * 0.1;
      }
    }

    // Apply gesture-specific animations with cartoon bounce
    if (gestureType) {
      const positions = getGesturePositions(gestureType);
      const bounce = Math.sin(state.clock.elapsedTime * 4) * 0.1;
      
      if (leftArmRef.current) {
        leftArmRef.current.rotation.x = positions.leftArm[0] + bounce;
        leftArmRef.current.rotation.y = positions.leftArm[1];
        leftArmRef.current.rotation.z = positions.leftArm[2];
      }
      
      if (rightArmRef.current) {
        rightArmRef.current.rotation.x = positions.rightArm[0] + bounce;
        rightArmRef.current.rotation.y = positions.rightArm[1];
        rightArmRef.current.rotation.z = positions.rightArm[2];
      }
      
      if (leftHandRef.current) {
        leftHandRef.current.rotation.x = positions.leftHand[0];
        leftHandRef.current.rotation.y = positions.leftHand[1];
        leftHandRef.current.rotation.z = positions.leftHand[2] + bounce * 0.5;
      }
      
      if (rightHandRef.current) {
        rightHandRef.current.rotation.x = positions.rightHand[0];
        rightHandRef.current.rotation.y = positions.rightHand[1];
        rightHandRef.current.rotation.z = positions.rightHand[2] + bounce * 0.5;
      }
      
      if (headRef.current) {
        headRef.current.rotation.x = positions.head[0];
        headRef.current.rotation.y = positions.head[1];
        headRef.current.rotation.z = positions.head[2];
        headRef.current.scale.setScalar(1 + bounce * 0.05);
      }
    }
  });

  return (
    <group ref={meshRef} position={[0, -1, 0]}>
      {/* Cartoon Head with exaggerated features */}
      <group ref={headRef} position={[0, 3, 0]}>
        {/* Face - bigger and rounder */}
        <mesh>
          <sphereGeometry args={[1, 32, 32]} />
          <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 80%, 70%)`} />
        </mesh>
        
        {/* Cartoon Hair - spiky and colorful */}
        <mesh position={[0, 0.4, -0.3]}>
          <sphereGeometry args={[1.1, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshToonMaterial color={`hsl(${220 + colorShift * 0.2}, 90%, 60%)`} />
        </mesh>
        
        {/* Hair spikes */}
        {[-0.5, -0.2, 0.2, 0.5].map((x, i) => (
          <mesh key={i} position={[x, 0.8, -0.2]} rotation={[0, 0, x * 0.3]}>
            <coneGeometry args={[0.15, 0.4, 8]} />
            <meshToonMaterial color={`hsl(${220 + colorShift * 0.2 + i * 10}, 90%, 60%)`} />
          </mesh>
        ))}
        
        {/* Big cartoon eyes */}
        <mesh position={[-0.3, 0.2, 0.8]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshToonMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.3, 0.2, 0.8]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshToonMaterial color="#FFFFFF" />
        </mesh>
        
        {/* Animated pupils */}
        <mesh position={[-0.3, 0.2, 0.9]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshToonMaterial color="#2C3E50" />
        </mesh>
        <mesh position={[0.3, 0.2, 0.9]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshToonMaterial color="#2C3E50" />
        </mesh>
        
        {/* Eye highlights */}
        <mesh position={[-0.28, 0.25, 0.95]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshToonMaterial color="#FFFFFF" />
        </mesh>
        <mesh position={[0.32, 0.25, 0.95]}>
          <sphereGeometry args={[0.03, 8, 8]} />
          <meshToonMaterial color="#FFFFFF" />
        </mesh>
        
        {/* Small cartoon nose */}
        <mesh position={[0, -0.05, 0.85]}>
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 70%, 65%)`} />
        </mesh>
        
        {/* Big cartoon smile */}
        <mesh position={[0, -0.3, 0.8]} rotation={[0, 0, 0]}>
          <torusGeometry args={[0.2, 0.08, 8, 16, Math.PI]} />
          <meshToonMaterial color="#E74C3C" />
        </mesh>
        
        {/* Cheek blush */}
        <mesh position={[-0.6, -0.1, 0.6]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshToonMaterial color="#FF9999" transparent opacity={0.6} />
        </mesh>
        <mesh position={[0.6, -0.1, 0.6]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshToonMaterial color="#FF9999" transparent opacity={0.6} />
        </mesh>
      </group>
      
      {/* Cartoon neck */}
      <mesh position={[0, 2, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 0.5, 12]} />
        <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 80%, 70%)`} />
      </mesh>
      
      {/* Cartoon body */}
      <group ref={bodyRef} position={[0, 0.5, 0]}>
        {/* Main torso - rounded and colorful */}
        <mesh>
          <capsuleGeometry args={[0.8, 2, 8, 16]} />
          <meshToonMaterial color={`hsl(${340 + colorShift * 0.3}, 85%, 65%)`} />
        </mesh>
        
        {/* Clothing pattern */}
        <mesh position={[0, 0.3, 0.8]}>
          <cylinderGeometry args={[0.6, 0.7, 1.8, 8]} />
          <meshToonMaterial color={`hsl(${180 + colorShift * 0.2}, 80%, 60%)`} transparent opacity={0.8} />
        </mesh>
        
        {/* Fun clothing details */}
        {[-0.3, 0, 0.3].map((y, i) => (
          <mesh key={i} position={[0, y, 0.85]}>
            <sphereGeometry args={[0.08, 8, 8]} />
            <meshToonMaterial color={`hsl(${60 + i * 30 + colorShift * 0.1}, 90%, 70%)`} />
          </mesh>
        ))}
      </group>
      
      {/* Left Cartoon Arm */}
      <group ref={leftArmRef} position={[-1.1, 1.5, 0]}>
        {/* Upper arm - rounded */}
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.18, 1, 6, 12]} />
          <meshToonMaterial color={`hsl(${340 + colorShift * 0.3}, 85%, 65%)`} />
        </mesh>
        
        {/* Forearm - cartoon style */}
        <mesh position={[0, -0.9, 0]}>
          <capsuleGeometry args={[0.15, 0.8, 6, 12]} />
          <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 80%, 70%)`} />
        </mesh>
        
        {/* Left Hand - bigger and rounder */}
        <group ref={leftHandRef} position={[0, -1.6, 0]}>
          <mesh>
            <sphereGeometry args={[0.3, 12, 12]} />
            <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 80%, 70%)`} />
          </mesh>
          
          {/* Cartoon fingers - simplified */}
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[(i - 1.5) * 0.15, -0.25, 0.2]} rotation={[0, 0, (i - 1.5) * 0.2]}>
              <capsuleGeometry args={[0.05, 0.3, 4, 8]} />
              <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 75%, 65%)`} />
            </mesh>
          ))}
          {/* Thumb */}
          <mesh position={[0.25, -0.1, 0.15]} rotation={[0, 0, 0.5]}>
            <capsuleGeometry args={[0.05, 0.25, 4, 8]} />
            <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 75%, 65%)`} />
          </mesh>
        </group>
      </group>
      
      {/* Right Cartoon Arm */}
      <group ref={rightArmRef} position={[1.1, 1.5, 0]}>
        {/* Upper arm - rounded */}
        <mesh position={[0, 0, 0]}>
          <capsuleGeometry args={[0.18, 1, 6, 12]} />
          <meshToonMaterial color={`hsl(${340 + colorShift * 0.3}, 85%, 65%)`} />
        </mesh>
        
        {/* Forearm - cartoon style */}
        <mesh position={[0, -0.9, 0]}>
          <capsuleGeometry args={[0.15, 0.8, 6, 12]} />
          <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 80%, 70%)`} />
        </mesh>
        
        {/* Right Hand - bigger and rounder */}
        <group ref={rightHandRef} position={[0, -1.6, 0]}>
          <mesh>
            <sphereGeometry args={[0.3, 12, 12]} />
            <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 80%, 70%)`} />
          </mesh>
          
          {/* Cartoon fingers - simplified */}
          {[0, 1, 2, 3].map((i) => (
            <mesh key={i} position={[(i - 1.5) * 0.15, -0.25, 0.2]} rotation={[0, 0, (i - 1.5) * 0.2]}>
              <capsuleGeometry args={[0.05, 0.3, 4, 8]} />
              <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 75%, 65%)`} />
            </mesh>
          ))}
          {/* Thumb */}
          <mesh position={[-0.25, -0.1, 0.15]} rotation={[0, 0, -0.5]}>
            <capsuleGeometry args={[0.05, 0.25, 4, 8]} />
            <meshToonMaterial color={`hsl(${30 + colorShift * 0.1}, 75%, 65%)`} />
          </mesh>
        </group>
      </group>
      
      {/* Gesture indicator text */}
      {currentGesture && (
        <Text
          position={[0, 5, 0]}
          fontSize={0.5}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.02}
          outlineColor="black"
        >
          {currentGesture}
        </Text>
      )}
    </group>
  );
}

const AIAvatar = ({ text, isActive = false, enableSpeechInput = false }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentGesture, setCurrentGesture] = useState('');
  const [gestureType, setGestureType] = useState('');
  const [displayText, setDisplayText] = useState('');
  const [hasError, setHasError] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState(null);

  // Enhanced sign language gesture mapping with animation types
  const gestureMap = {
    'hello': { text: 'Hello 👋', type: 'hello' },
    'hi': { text: 'Hello 👋', type: 'hello' },
    'welcome': { text: 'Welcome 🤗', type: 'hello' },
    'thank you': { text: 'Thank You 🙏', type: 'thank you' },
    'thanks': { text: 'Thank You 🙏', type: 'thank you' },
    'yes': { text: 'Yes ✅', type: 'yes' },
    'no': { text: 'No ❌', type: 'no' },
    'help': { text: 'Help 🆘', type: 'help' },
    'learn': { text: 'Learn 📚', type: 'learn' },
    'learning': { text: 'Learn 📚', type: 'learn' },
    'study': { text: 'Study 📖', type: 'learn' },
    'course': { text: 'Course 📖', type: 'learn' },
    'courses': { text: 'Courses 📚', type: 'learn' },
    'community': { text: 'Community 👥', type: 'hello' },
    'dashboard': { text: 'Dashboard 📊', type: 'learn' },
    'login': { text: 'Login 🔐', type: 'help' },
    'sign in': { text: 'Sign In 🔐', type: 'help' },
    'good': { text: 'Good 👍', type: 'yes' },
    'bad': { text: 'Bad 👎', type: 'no' },
    'please': { text: 'Please 🙏', type: 'thank you' },
    'sorry': { text: 'Sorry 😔', type: 'thank you' },
    'excuse me': { text: 'Excuse Me 🤚', type: 'help' },
    'how are you': { text: 'How Are You? 🤔', type: 'hello' },
    'fine': { text: 'Fine 👌', type: 'yes' },
    'okay': { text: 'Okay 👌', type: 'yes' },
    'understand': { text: 'Understand 💡', type: 'yes' },
    'question': { text: 'Question ❓', type: 'help' },
    'answer': { text: 'Answer 💬', type: 'learn' },
    'teacher': { text: 'Teacher 👩‍🏫', type: 'learn' },
    'student': { text: 'Student 👨‍🎓', type: 'learn' },
    'book': { text: 'Book 📖', type: 'learn' },
    'read': { text: 'Read 👀', type: 'learn' },
    'write': { text: 'Write ✍️', type: 'learn' },
    'listen': { text: 'Listen 👂', type: 'learn' },
    'speak': { text: 'Speak 🗣️', type: 'hello' },
    'see': { text: 'See 👁️', type: 'learn' },
    'hear': { text: 'Hear 👂', type: 'learn' }
  };

  // Convert text to sign language gestures
  const processTextToSign = (inputText) => {
    if (!inputText) return;
    
    try {
      setIsAnimating(true);
      setDisplayText(inputText);
      
      // Find matching gesture - check for phrases first, then individual words
      const lowerText = inputText.toLowerCase();
      let foundGesture = null;
      
      // Check for exact phrase matches first
      for (const phrase in gestureMap) {
        if (lowerText.includes(phrase)) {
          foundGesture = gestureMap[phrase];
          break;
        }
      }
      
      // If no phrase match, check individual words
      if (!foundGesture) {
        const words = lowerText.split(' ');
        for (const word of words) {
          if (gestureMap[word]) {
            foundGesture = gestureMap[word];
            break;
          }
        }
      }
      
      if (!foundGesture) {
        // Default gesture for unknown words
        foundGesture = { text: 'Speaking... 🗣️', type: 'hello' };
      }
      
      setCurrentGesture(foundGesture.text);
      setGestureType(foundGesture.type);
      
      // Animation duration based on text length
      const duration = Math.max(4000, inputText.length * 200);
      
      setTimeout(() => {
        setIsAnimating(false);
        setTimeout(() => {
          setCurrentGesture('');
          setGestureType('');
        }, 500);
      }, duration);
    } catch (error) {
      console.error('Avatar animation error:', error);
      setHasError(true);
    }
  };

  // Process text input
  useEffect(() => {
    if (text && isActive) {
      processTextToSign(text);
    }
  }, [text, isActive]);

  // Initialize speech recognition for avatar
  useEffect(() => {
    if (enableSpeechInput && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-US';

      recognitionInstance.onresult = (event) => {
        const spokenText = event.results[0][0].transcript;
        console.log('Avatar heard:', spokenText);
        processTextToSign(spokenText);
      };

      recognitionInstance.onerror = (event) => {
        console.error('Avatar speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionInstance.onend = () => {
        setIsListening(false);
      };

      setRecognition(recognitionInstance);
    }
  }, [enableSpeechInput]);

  // Start listening function
  const startListening = () => {
    if (recognition && !isListening) {
      setIsListening(true);
      recognition.start();
    }
  };

  // Error boundary effect
  useEffect(() => {
    const handleError = (error) => {
      console.error('Global avatar error:', error);
      setHasError(true);
    };

    window.addEventListener('error', handleError);
    return () => window.removeEventListener('error', handleError);
  }, []);

  // Premium 3D Avatar with Perfect Design
  const FallbackAvatar = () => (
    <div className="flex items-center justify-center h-full relative bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Professional 3D Avatar */}
        <div className="relative scale-150 transform translate-y-4">
          <motion.div 
            animate={{ 
              y: isAnimating ? [0, -4, 0] : [0, -1, 0],
              rotateY: isAnimating ? [0, 2, -2, 0] : 0
            }}
            transition={{ 
              duration: isAnimating ? 2 : 5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="relative"
          >
            {/* Premium 3D Body */}
            <div className="relative">
              {/* Professional Torso */}
              <div className="w-20 h-28 mx-auto relative">
                {/* Main Body Shape */}
                <div className="w-20 h-28 bg-gradient-to-b from-cyan-400 via-cyan-500 to-cyan-600 mx-auto relative shadow-2xl" 
                     style={{
                       borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                       transform: 'perspective(100px) rotateX(5deg)'
                     }}>
                  
                  {/* Advanced 3D Shading */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-300/40 via-transparent to-cyan-700/60" 
                       style={{ borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}></div>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-white/10 to-transparent" 
                       style={{ borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}></div>
                  
                  {/* Shirt Details */}
                  <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-16 h-6 bg-cyan-300/30 rounded-b-xl border-b border-cyan-200/50"></div>
                  
                  {/* Subtle Fabric Texture */}
                  <div className="absolute inset-2 bg-gradient-to-br from-white/8 to-transparent rounded-full"></div>
                  
                  {/* Body Contour */}
                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-12 h-16 bg-gradient-to-b from-white/5 to-transparent rounded-full"></div>
                </div>
              </div>
            </div>
            
            {/* Premium 3D Head */}
            <motion.div 
              animate={{ 
                rotateX: gestureType === 'yes' ? [0, 8, -8, 0] : 0,
                rotateY: gestureType === 'no' ? [0, 15, -15, 0] : 0,
                scale: isAnimating ? [1, 1.01, 1] : 1
              }}
              transition={{ duration: 1.2, repeat: isAnimating && (gestureType === 'yes' || gestureType === 'no') ? 2 : 0 }}
              className="w-16 h-20 mx-auto relative -mt-6 z-10"
              style={{ transform: 'perspective(200px) rotateX(-5deg)' }}
            >
              {/* Premium Face Design */}
              <div className="w-16 h-20 bg-gradient-to-b from-amber-100 via-amber-200 to-amber-300 rounded-full shadow-2xl relative overflow-hidden"
                   style={{ 
                     borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                     transform: 'perspective(100px) rotateY(2deg)'
                   }}>
                
                {/* Advanced Face Shading */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-50/60 via-transparent to-amber-400/60 rounded-full"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-white/10 to-transparent rounded-full"></div>
                
                {/* Premium Hair */}
                <div className="absolute -top-3 -left-2 w-20 h-16 bg-gradient-to-b from-amber-900 via-amber-800 to-amber-700 shadow-2xl"
                     style={{ 
                       borderRadius: '50% 50% 20% 20% / 80% 80% 20% 20%',
                       transform: 'perspective(80px) rotateX(10deg)'
                     }}>
                  {/* Hair Depth */}
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-700/40 via-transparent to-amber-900/60"
                       style={{ borderRadius: '50% 50% 20% 20% / 80% 80% 20% 20%' }}></div>
                  
                  {/* Hair Highlights */}
                  <div className="absolute top-1 left-2 w-12 h-8 bg-gradient-to-b from-yellow-700/40 to-transparent rounded-full"></div>
                </div>
                
                {/* Hair Side Parts */}
                <div className="absolute -top-1 -left-1 w-4 h-12 bg-gradient-to-b from-amber-800 to-amber-700 rounded-l-full transform -rotate-15 shadow-lg"></div>
                <div className="absolute -top-1 -right-1 w-4 h-12 bg-gradient-to-b from-amber-800 to-amber-700 rounded-r-full transform rotate-15 shadow-lg"></div>
              
                {/* Premium Eyes */}
                <div className="absolute top-6 left-2 w-4 h-3 bg-white rounded-full shadow-lg overflow-hidden"
                     style={{ transform: 'perspective(50px) rotateY(-10deg)' }}>
                  
                  <motion.div 
                    animate={{ 
                      x: gestureType === 'hello' ? [0, 0.5, -0.5, 0] : [0, 0.2, -0.2, 0],
                      scale: isAnimating ? [1, 0.9, 1] : [1, 0.95, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-3 h-3 bg-gradient-to-b from-brown-600 to-brown-800 rounded-full mt-0 ml-0.5 relative"
                  >
                    {/* Detailed Iris */}
                    <div className="absolute inset-0.5 bg-gradient-radial from-brown-400 via-brown-600 to-brown-800 rounded-full"></div>
                    {/* Pupil */}
                    <div className="absolute top-0.5 left-0.5 w-2 h-2 bg-black rounded-full"></div>
                    {/* Eye Shine */}
                    <div className="absolute top-0 right-0 w-1 h-1 bg-white rounded-full opacity-90"></div>
                    <div className="absolute bottom-0.5 left-1 w-0.5 h-0.5 bg-white/60 rounded-full"></div>
                  </motion.div>
                </div>
                
                <div className="absolute top-6 right-2 w-4 h-3 bg-white rounded-full shadow-lg overflow-hidden"
                     style={{ transform: 'perspective(50px) rotateY(10deg)' }}>
                  
                  <motion.div 
                    animate={{ 
                      x: gestureType === 'hello' ? [0, -0.5, 0.5, 0] : [0, -0.2, 0.2, 0],
                      scale: isAnimating ? [1, 0.9, 1] : [1, 0.95, 1]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-3 h-3 bg-gradient-to-b from-brown-600 to-brown-800 rounded-full mt-0 ml-0.5 relative"
                  >
                    {/* Detailed Iris */}
                    <div className="absolute inset-0.5 bg-gradient-radial from-brown-400 via-brown-600 to-brown-800 rounded-full"></div>
                    {/* Pupil */}
                    <div className="absolute top-0.5 left-0.5 w-2 h-2 bg-black rounded-full"></div>
                    {/* Eye Shine */}
                    <div className="absolute top-0 right-0 w-1 h-1 bg-white rounded-full opacity-90"></div>
                    <div className="absolute bottom-0.5 left-1 w-0.5 h-0.5 bg-white/60 rounded-full"></div>
                  </motion.div>
                </div>
                
                {/* Professional Eyebrows */}
                <div className="absolute top-4 left-2 w-4 h-1 bg-gradient-to-r from-amber-900 to-amber-800 rounded-full transform -rotate-6 shadow-sm"></div>
                <div className="absolute top-4 right-2 w-4 h-1 bg-gradient-to-l from-amber-900 to-amber-800 rounded-full transform rotate-6 shadow-sm"></div>
              
                {/* Realistic Nose */}
                <div className="absolute top-11 left-1/2 transform -translate-x-1/2 w-3 h-4 bg-gradient-to-b from-orange-300 to-orange-400 rounded-full shadow-md">
                  {/* Nose Bridge */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-3 bg-orange-200/50 rounded-full"></div>
                  {/* Nostrils */}
                  <div className="absolute bottom-0 left-0.5 w-0.5 h-1 bg-orange-500/60 rounded-full"></div>
                  <div className="absolute bottom-0 right-0.5 w-0.5 h-1 bg-orange-500/60 rounded-full"></div>
                </div>
                
                {/* Realistic Mouth */}
                <motion.div 
                  animate={{ 
                    scaleX: isAnimating ? [1, 1.05, 1] : 1,
                    scaleY: gestureType === 'hello' ? [1, 1.1, 1] : [1, 1.02, 1]
                  }}
                  transition={{ duration: 1.5, repeat: isAnimating ? Infinity : 0 }}
                  className="absolute top-15 left-1/2 transform -translate-x-1/2 w-10 h-5 bg-gradient-to-b from-red-300 to-red-400 rounded-full shadow-lg border border-red-200/50 overflow-hidden"
                >
                  {/* Upper Lip */}
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-2 bg-red-400/80 rounded-t-full"></div>
                  {/* Lower Lip */}
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-9 h-3 bg-red-500/90 rounded-b-full"></div>
                  {/* Teeth */}
                  <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-7 h-1.5 bg-white rounded-sm"></div>
                  {/* Lip Highlight */}
                  <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-red-300/60 rounded-full"></div>
                </motion.div>
                
                {/* Natural Cheeks */}
                <motion.div 
                  animate={{ 
                    scale: isAnimating ? [1, 1.03, 1] : [1, 1.01, 1],
                    opacity: [0.4, 0.6, 0.4]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-10 -left-2 w-5 h-5 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full blur-sm"
                />
                <motion.div 
                  animate={{ 
                    scale: isAnimating ? [1, 1.03, 1] : [1, 1.01, 1],
                    opacity: [0.4, 0.6, 0.4]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-10 -right-2 w-5 h-5 bg-gradient-to-bl from-pink-200 to-pink-300 rounded-full blur-sm"
                />
              </div>
            </motion.div>
            
            {/* Realistic 3D Arms like the image */}
            {/* Realistic Left Arm */}
            <motion.div 
              animate={{ 
                rotate: gestureType === 'hello' ? [0, -25, 25, -12] : 
                        gestureType === 'help' ? [0, -50, -50, -50] : 
                        gestureType === 'thank you' ? [0, -40, -15, -40] :
                        gestureType === 'yes' ? [0, -18, -18, -18] : [0, -12, -8, -12],
                y: gestureType === 'help' ? [0, -8, -8, -8] : [0, -1, 0, -1]
              }}
              transition={{ 
                duration: gestureType === 'hello' ? 1.8 : 2.2, 
                repeat: isAnimating ? 2 : 0,
                ease: "easeInOut"
              }}
              className="absolute -left-14 top-14 origin-top"
            >
              {/* Realistic Upper Arm */}
              <div className="w-8 h-18 bg-gradient-to-b from-sky-300 via-sky-400 to-orange-300 rounded-full shadow-xl relative">
                {/* 3D Arm Shading */}
                <div className="absolute inset-0 bg-gradient-to-r from-sky-200/40 via-transparent to-sky-600/40 rounded-full"></div>
                <div className="absolute inset-1 bg-gradient-to-b from-white/25 to-transparent rounded-full"></div>
                {/* Sleeve Detail */}
                <div className="absolute bottom-0 left-0 right-0 h-4 bg-sky-400/80 rounded-b-full border-t border-sky-300/50"></div>
              </div>
              
              {/* Realistic Forearm */}
              <motion.div
                animate={{
                  rotate: gestureType === 'hello' ? [0, 40, -40, 18] :
                          gestureType === 'help' ? [0, 80, 80, 80] :
                          gestureType === 'thank you' ? [0, 55, 25, 55] : [0, 18, 8, 18]
                }}
                transition={{ 
                  duration: gestureType === 'hello' ? 1.8 : 2.2, 
                  repeat: isAnimating ? 2 : 0,
                  ease: "easeInOut"
                }}
                className="w-7 h-16 bg-gradient-to-b from-orange-300 to-orange-400 rounded-full shadow-xl relative -mt-3 ml-0.5"
              >
                {/* 3D Forearm Shading */}
                <div className="absolute inset-0 bg-gradient-to-r from-orange-200/40 via-transparent to-orange-500/40 rounded-full"></div>
                <div className="absolute inset-1 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
                
                {/* Realistic Left Hand */}
                <motion.div
                  animate={{
                    rotate: gestureType === 'hello' ? [0, -15, 15, -8] :
                            gestureType === 'help' ? [0, -25, -25, -25] :
                            gestureType === 'thank you' ? [0, 12, -12, 12] : [0, -3, 3, -3],
                    scale: isAnimating ? [1, 1.03, 1] : 1
                  }}
                  transition={{ 
                    duration: 1.5, 
                    repeat: isAnimating ? 3 : 0,
                    ease: "easeInOut"
                  }}
                  className="absolute -bottom-4 -left-1 w-10 h-10 bg-gradient-to-b from-orange-300 to-orange-400 rounded-full shadow-xl relative"
                >
                  {/* 3D Hand Shading */}
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-200/30 via-transparent to-orange-500/30 rounded-full"></div>
                  
                  {/* Realistic Fingers */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        rotate: gestureType === 'hello' && i < 4 ? [0, 15, -15, 8] :
                                gestureType === 'help' && i === 0 ? [0, 35, 35, 35] :
                                gestureType === 'thank you' ? [0, 8, -8, 8] : [0, 3, -3, 3],
                        scale: isAnimating ? [1, 1.05, 1] : [1, 1.01, 1]
                      }}
                      transition={{ 
                        duration: 1, 
                        repeat: isAnimating ? 4 : 0,
                        delay: i * 0.08,
                        ease: "easeInOut"
                      }}
                      className="absolute w-2 h-5 bg-gradient-to-b from-orange-400 to-orange-500 rounded-full shadow-md"
                      style={{ 
                        left: `${3 + i * 3}px`, 
                        top: '-10px',
                        transform: `rotate(${(i - 2) * 6}deg)`,
                        transformOrigin: 'bottom center'
                      }}
                    />
                  ))}
                  
                  {/* Realistic Thumb */}
                  <motion.div
                    animate={{ 
                      rotate: gestureType === 'hello' ? [0, 25, -25, 12] :
                              gestureType === 'help' ? [0, 50, 50, 50] : [0, 12, -12, 12]
                    }}
                    transition={{ 
                      duration: 1.2, 
                      repeat: isAnimating ? 3 : 0,
                      ease: "easeInOut"
                    }}
                    className="absolute w-2 h-4 bg-gradient-to-b from-orange-400 to-orange-500 rounded-full shadow-md"
                    style={{ 
                      left: '15px', 
                      top: '-3px',
                      transform: 'rotate(40deg)',
                      transformOrigin: 'bottom center'
                    }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
            
            {/* Right Arm */}
            <motion.div 
              animate={{ 
                rotate: gestureType === 'hello' ? [0, 30, -30, 15] : 
                        gestureType === 'help' ? [0, 60, 60, 60] : 
                        gestureType === 'thank you' ? [0, 45, 20, 45] :
                        gestureType === 'yes' ? [0, 20, 20, 20] : [0, 15, 10, 15],
                y: gestureType === 'help' ? [0, -10, -10, -10] : [0, -2, 0, -2]
              }}
              transition={{ 
                duration: gestureType === 'hello' ? 1.5 : 2, 
                repeat: isAnimating ? 3 : 0,
                ease: "easeInOut"
              }}
              className="absolute -right-12 top-12 origin-top"
            >
              {/* Upper Arm */}
              <div className="w-7 h-16 bg-gradient-to-b from-blue-400 via-blue-500 to-amber-300 rounded-full shadow-lg border border-blue-300/50 relative">
                <div className="absolute inset-1 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
              </div>
              
              {/* Forearm */}
              <motion.div
                animate={{
                  rotate: gestureType === 'hello' ? [0, -45, 45, -20] :
                          gestureType === 'help' ? [0, -90, -90, -90] :
                          gestureType === 'thank you' ? [0, -60, -30, -60] : [0, -20, -10, -20]
                }}
                transition={{ 
                  duration: gestureType === 'hello' ? 1.5 : 2, 
                  repeat: isAnimating ? 3 : 0,
                  ease: "easeInOut"
                }}
                className="w-6 h-14 bg-gradient-to-b from-amber-300 to-amber-400 rounded-full shadow-md border border-amber-200/50 relative -mt-2 ml-0.5"
              >
                <div className="absolute inset-1 bg-gradient-to-b from-white/15 to-transparent rounded-full"></div>
                
                {/* Right Hand */}
                <motion.div
                  animate={{
                    rotate: gestureType === 'hello' ? [0, 20, -20, 10] :
                            gestureType === 'help' ? [0, 30, 30, 30] :
                            gestureType === 'thank you' ? [0, -15, 15, -15] : [0, 5, -5, 5],
                    scale: isAnimating ? [1, 1.05, 1] : 1
                  }}
                  transition={{ 
                    duration: 1.2, 
                    repeat: isAnimating ? 4 : 0,
                    ease: "easeInOut"
                  }}
                  className="absolute -bottom-3 -right-1 w-8 h-8 bg-gradient-to-b from-amber-300 to-amber-400 rounded-full shadow-lg border border-amber-200/50"
                >
                  {/* Professional Fingers */}
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        rotate: gestureType === 'hello' && i < 4 ? [0, -20, 20, -10] :
                                gestureType === 'help' && i === 0 ? [0, -45, -45, -45] :
                                gestureType === 'thank you' ? [0, -10, 10, -10] : [0, -5, 5, -5],
                        scale: isAnimating ? [1, 1.1, 1] : [1, 1.02, 1]
                      }}
                      transition={{ 
                        duration: 0.8, 
                        repeat: isAnimating ? 5 : 0,
                        delay: i * 0.1,
                        ease: "easeInOut"
                      }}
                      className="absolute w-1.5 h-4 bg-gradient-to-b from-amber-400 to-amber-500 rounded-full shadow-sm"
                      style={{ 
                        left: `${2 + i * 2.5}px`, 
                        top: '-8px',
                        transform: `rotate(${(i - 2) * -8}deg)`,
                        transformOrigin: 'bottom center'
                      }}
                    />
                  ))}
                  
                  {/* Thumb */}
                  <motion.div
                    animate={{ 
                      rotate: gestureType === 'hello' ? [0, -30, 30, -15] :
                              gestureType === 'help' ? [0, -60, -60, -60] : [0, -15, 15, -15]
                    }}
                    transition={{ 
                      duration: 1, 
                      repeat: isAnimating ? 4 : 0,
                      ease: "easeInOut"
                    }}
                    className="absolute w-1.5 h-3 bg-gradient-to-b from-amber-400 to-amber-500 rounded-full shadow-sm"
                    style={{ 
                      left: '-2px', 
                      top: '-2px',
                      transform: 'rotate(-45deg)',
                      transformOrigin: 'bottom center'
                    }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
        
        {/* Avatar Name */}
        <motion.h2 
          animate={{ 
            scale: [1, 1.02, 1],
            color: isAnimating ? ['#60a5fa', '#a78bfa', '#f472b6', '#60a5fa'] : ['#ffffff']
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl font-bold mb-2"
        >
          🎨 Zara - Cartoon Avatar
        </motion.h2>
        <p className="text-sm opacity-75 mb-4">Animated Sign Language Interpreter</p>
        
        {/* Gesture Display */}
        {currentGesture && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.8 }}
            className="mt-6 p-4 bg-gradient-to-r from-pink-500/30 via-purple-500/30 to-blue-500/30 backdrop-blur-sm rounded-xl border border-white/30"
          >
            <motion.p 
              animate={{ 
                scale: [1, 1.1, 1],
                color: ['#fbbf24', '#f472b6', '#60a5fa', '#fbbf24']
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-2xl font-bold"
            >
              {currentGesture}
            </motion.p>
            <p className="text-xs mt-2 opacity-75">
              Gesture: {gestureType || 'speaking'}
            </p>
          </motion.div>
        )}
        
        {/* Floating emojis */}
        <div className="absolute inset-0 pointer-events-none">
          {['✨', '🌟', '💫', '⭐', '🎈'].map((emoji, index) => (
            <motion.span
              key={index}
              animate={{ 
                y: [0, -20, 0],
                x: [0, Math.sin(index) * 10, 0],
                opacity: isAnimating ? [0.3, 1, 0.3] : [0.1, 0.3, 0.1],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ 
                duration: 3 + index * 0.5, 
                repeat: Infinity,
                delay: index * 0.5
              }}
              className="absolute text-2xl"
              style={{ 
                left: `${20 + index * 15}%`, 
                top: `${10 + index * 10}%`
              }}
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      </div>
    </div>
  );

  // Error boundary for Three.js
  const AvatarCanvas = () => {
    try {
      return (
        <Canvas camera={{ position: [0, 3, 6], fov: 60 }}>
          <Suspense fallback={<FallbackAvatar />}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 10, 5]} intensity={1.2} color="#FFE4B5" />
            <pointLight position={[2, 5, 3]} intensity={1} color="#FF69B4" />
            <pointLight position={[-2, 3, 2]} intensity={0.8} color="#00CED1" />
            <hemisphereLight skyColor="#87CEEB" groundColor="#FFB6C1" intensity={0.6} />
            
            <Avatar 
              isAnimating={isAnimating} 
              currentGesture={currentGesture} 
              gestureType={gestureType}
            />
            
            <OrbitControls 
              enableZoom={true}
              enablePan={false}
              maxPolarAngle={Math.PI / 1.8}
              minPolarAngle={Math.PI / 6}
              autoRotate={false}
              maxDistance={10}
              minDistance={4}
            />
          </Suspense>
        </Canvas>
      );
    } catch (error) {
      console.error('Avatar rendering error:', error);
      return <FallbackAvatar />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative w-full h-96 bg-gradient-to-br from-blue-900/20 to-purple-900/20 rounded-2xl overflow-hidden"
    >
      {/* Always show fallback avatar for guaranteed visibility */}
      <FallbackAvatar />
      
      {/* Status Indicator */}
      <div className="absolute top-4 right-4">
        <div className={`w-3 h-3 rounded-full ${isAnimating ? 'bg-green-400 animate-pulse' : 'bg-gray-400'}`} />
      </div>
      
      {/* Text Display */}
      {displayText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3"
        >
          <p className="text-white text-sm font-medium">{displayText}</p>
          {currentGesture && (
            <p className="text-blue-300 text-xs mt-1">Sign: {currentGesture}</p>
          )}
        </motion.div>
      )}
      
      {/* Avatar Info */}
      <div className="absolute top-4 left-4 text-white">
        <h3 className="font-semibold text-sm">Zara - Cartoon Sign Language Avatar</h3>
        <p className="text-xs opacity-75">
          {isActive ? (isAnimating ? 'Animating Sign Language! 🎨' : 'Ready to Animate! ✨') : 'Sleeping... 😴'}
        </p>
        {isListening && (
          <p className="text-xs text-green-400 animate-pulse">🎤 Listening for Fun!</p>
        )}
      </div>

      {/* Speech Input Controls */}
      {enableSpeechInput && (
        <div className="absolute bottom-4 right-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={startListening}
            disabled={isListening}
            className={`p-3 rounded-full transition-all duration-300 ${
              isListening 
                ? 'bg-green-500 text-white cursor-not-allowed' 
                : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
            title="Click to speak and see sign language"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
              <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
            </svg>
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default AIAvatar;
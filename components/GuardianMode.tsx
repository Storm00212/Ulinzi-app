import React, { useState, useEffect, useRef } from 'react';
import { MicrophoneIcon, ShieldExclamationIcon } from '@heroicons/react/24/solid';

// Fix: Add type definition for the Web Speech API's SpeechRecognition to resolve TypeScript error.
interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: () => void;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
}

const COOLDOWN_PERIOD = 30000; // 30 seconds

// Keywords in both English and Kiswahili
const DISTRESS_KEYWORDS = [
  'help me', 'danger', 'sos', 'get away', 'stop it', 'leave me alone', 
  'usaidizi', 'niache', 'hatari', 'wacha'
];

interface GuardianModeProps {
  sendSosAlert: (isAutomatic: boolean) => void;
}

const GuardianMode: React.FC<GuardianModeProps> = ({ sendSosAlert }) => {
  const [isActive, setIsActive] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [sosCooldown, setSosCooldown] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [listeningStatus, setListeningStatus] = useState('Idle');
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  // Cooldown timer logic
  useEffect(() => {
    let timer: number | null = null;
    if (sosCooldown) {
      setCountdown(COOLDOWN_PERIOD / 1000);
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            if (timer) clearInterval(timer);
            setSosCooldown(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setCountdown(0);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [sosCooldown]);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const startMonitoring = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setListeningStatus('Speech recognition not supported by this browser.');
      setIsActive(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;
    recognition.continuous = true;
    recognition.interimResults = false;
    // Set language to English, but it's often good at picking up other languages too
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setListeningStatus('Actively listening...');
      setPermissionStatus('granted');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
      console.log('Heard:', transcript); // For debugging
      
      const foundKeyword = DISTRESS_KEYWORDS.find(keyword => transcript.includes(keyword));

      if (foundKeyword && !sosCooldown) {
        console.log(`Distress keyword "${foundKeyword}" detected! Sending automatic SOS.`);
        setListeningStatus(`Threat detected: "${foundKeyword}"`);
        sendSosAlert(true);
        setSosCooldown(true);
      }
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        setPermissionStatus('denied');
        setListeningStatus('Microphone access denied.');
        setIsActive(false);
      } else {
        setListeningStatus(`Error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      // Restart recognition if it stops unexpectedly while active
      if (isActive && recognitionRef.current) {
        recognition.start();
      } else {
        setListeningStatus('Idle');
      }
    };

    recognition.start();
  };

  const stopMonitoring = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }
  };
  
  const handleToggle = () => {
    if (isActive) {
      stopMonitoring();
      setIsActive(false);
    } else {
      setIsActive(true);
      startMonitoring();
    }
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center space-y-6">
      <div className="flex justify-center items-center space-x-3">
        <ShieldExclamationIcon className="w-8 h-8 text-yellow-500" />
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Guardian Mode</h2>
      </div>
      <p className="text-gray-600 dark:text-gray-300">
        When activated, Ulinzi will use your microphone to listen for distress keywords (e.g., "help me", "usaidizi") to trigger an automatic SOS.
      </p>

      <div className="flex justify-center items-center space-x-4">
        <span className="font-medium text-gray-700 dark:text-gray-300">OFF</span>
        <label htmlFor="guardian-toggle" className="relative inline-flex items-center cursor-pointer">
          <input type="checkbox" id="guardian-toggle" className="sr-only peer" checked={isActive} onChange={handleToggle} />
          <div className="w-14 h-8 bg-gray-200 dark:bg-gray-600 rounded-full peer peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 peer-checked:bg-green-600"></div>
          <span className="absolute left-1 top-1 w-6 h-6 bg-white border-gray-300 border rounded-full transition-transform peer-checked:translate-x-6"></span>
        </label>
        <span className={`font-medium ${isActive ? 'text-green-500' : 'text-gray-700 dark:text-gray-300'}`}>ON</span>
      </div>

      {isActive && (
        <div className="space-y-4 pt-4 animate-fade-in">
          <div className="flex items-center justify-center space-x-2 text-green-600 dark:text-green-400">
            <MicrophoneIcon className="w-6 h-6 animate-pulse" />
            <p className="font-semibold">{listeningStatus}</p>
          </div>
           {sosCooldown && (
            <p className="text-sm text-yellow-600 dark:text-yellow-400 font-bold">
              SOS SENT! Monitoring paused. Resuming in {countdown > 0 ? `${countdown}s` : "..."}.
            </p>
          )}
        </div>
      )}

      {permissionStatus === 'denied' && (
        <p className="text-red-600 font-medium pt-2">
          Microphone access was denied. Please enable it in your browser settings to use Guardian Mode.
        </p>
      )}
    </div>
  );
};

export default GuardianMode;
import React, { useState, useEffect } from 'react';
import { ShieldCheckIcon, ChatBubbleLeftRightIcon, MapIcon, BookOpenIcon, MicrophoneIcon, UserGroupIcon } from '@heroicons/react/24/solid';
import { View, EmergencyContact } from './types';
import Header from './components/Header';
import SosButton from './components/SosButton';
import Chatbot from './components/Chatbot';
import SafetyMap from './components/SafetyMap';
import RightsHub from './components/RightsHub';
import GuardianMode from './components/GuardianMode';
import Dashboard from './components/Dashboard';
import Contacts, { policeContact } from './components/Contacts';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [alertStatus, setAlertStatus] = useState('');
  const [isSendingAlert, setIsSendingAlert] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const sendSosAlert = (isAutomatic: boolean = false) => {
    if (isSendingAlert) return;

    setIsSendingAlert(true);
    const alertType = isAutomatic ? 'Guardian Mode detected a threat!' : 'Manual SOS triggered!';
    setAlertStatus(`${alertType} Getting your location...`);

    // 1. Fetch contacts from local storage and include the default police contact
    let contacts: EmergencyContact[] = [];
    try {
      const storedContacts = localStorage.getItem('emergencyContacts');
      if (storedContacts) {
        contacts = JSON.parse(storedContacts);
      }
    } catch (e) {
      console.error("Could not parse contacts from localStorage", e);
    }
    const allRecipients = [policeContact, ...contacts];
    const phoneNumbers = allRecipients.map(c => c.phone).join(',');

    // 2. Get location
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const locationUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
        
        // 3. Construct messages
        const sosMessage = `URGENT: I am in danger and need help. My current location is: ${locationUrl}`;
        const shareMessage = `URGENT: I am in danger and need help. My location is: ${locationUrl}\n\n(Please forward this to my emergency contacts and the police).`;

        setAlertStatus('Preparing message for you to share...');

        // 4. Use Web Share API if available
        if (navigator.share) {
          try {
            await navigator.share({
              title: 'Emergency SOS',
              text: shareMessage,
            });
            setAlertStatus('Share dialog opened. Select an app to send your alert.');
          } catch (error) {
            console.error('Error using Web Share API:', error);
            if ((error as DOMException).name !== 'AbortError') {
                setAlertStatus('Share failed. Trying SMS fallback...');
                const smsLink = `sms:${phoneNumbers}?body=${encodeURIComponent(sosMessage)}`;
                window.location.href = smsLink;
            } else {
                setAlertStatus('Share was cancelled.');
            }
          }
        } else {
          // 5. Fallback for browsers without Web Share API (e.g., desktop)
          setAlertStatus('Web Share not supported. Opening your SMS app...');
          const smsLink = `sms:${phoneNumbers}?body=${encodeURIComponent(sosMessage)}`;
          window.location.href = smsLink;
        }

        setIsSendingAlert(false);
        setTimeout(() => setAlertStatus(''), 8000);
      },
      (error) => {
        console.error("Geolocation error:", error);
        setAlertStatus(`Couldn't get location. Preparing alert without location...`);
        // Still try to send an alert, just without the location data.
        const sosMessageNoLocation = `URGENT: I am in danger and need help. I was unable to share my location. Please contact me immediately.`;
        const smsLink = `sms:${phoneNumbers}?body=${encodeURIComponent(sosMessageNoLocation)}`;
        window.location.href = smsLink;
        setIsSendingAlert(false);
        setTimeout(() => setAlertStatus(''), 8000);
      },
      { enableHighAccuracy: true }
    );
  };

  const renderView = () => {
    switch (currentView) {
      case View.CHAT:
        return <Chatbot />;
      case View.MAP:
        return <SafetyMap />;
      case View.RIGHTS:
        return <RightsHub />;
      case View.GUARDIAN:
        return <GuardianMode sendSosAlert={sendSosAlert} />;
      case View.CONTACTS:
        return <Contacts />;
      case View.DASHBOARD:
      default:
        return <Dashboard setActiveView={setCurrentView} />;
    }
  };

  const navItems = [
    { view: View.DASHBOARD, label: 'Home', icon: <ShieldCheckIcon className="w-6 h-6" /> },
    { view: View.CHAT, label: 'Chat', icon: <ChatBubbleLeftRightIcon className="w-6 h-6" /> },
    { view: View.MAP, label: 'Map', icon: <MapIcon className="w-6 h-6" /> },
    { view: View.RIGHTS, label: 'Rights', icon: <BookOpenIcon className="w-6 h-6" /> },
    { view: View.CONTACTS, label: 'Contacts', icon: <UserGroupIcon className="w-6 h-6" /> },
    { view: View.GUARDIAN, label: 'Guardian', icon: <MicrophoneIcon className="w-6 h-6" /> },
  ];

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex flex-col">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow container mx-auto p-4 pb-28">
        {alertStatus && (
            <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-md shadow-lg z-[100] dark:bg-green-900 dark:text-green-200 dark:border-green-600 w-11/12 max-w-lg" role="alert">
              <strong className="font-bold">SOS Alert: </strong>
              <span className="block sm:inline">{alertStatus}</span>
            </div>
        )}
        {renderView()}
      </main>
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-lg">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className={`flex flex-col items-center justify-center space-y-1 w-full ${
                currentView === item.view ? 'text-green-500' : 'text-gray-500 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400'
              } transition-colors duration-200`}
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      <SosButton onSos={() => sendSosAlert(false)} isSending={isSendingAlert} />
    </div>
  );
};

export default App;
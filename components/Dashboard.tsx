import React from 'react';
import type { View } from '../types';
import { ChatBubbleLeftRightIcon, MapIcon, BookOpenIcon, MicrophoneIcon, UserGroupIcon } from '@heroicons/react/24/outline';

interface DashboardProps {
  setActiveView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
  
  const features = [
    {
      view: 'CHAT' as View,
      title: 'AI Assistant',
      description: 'Get safety tips & legal advice.',
      icon: <ChatBubbleLeftRightIcon className="w-10 h-10 text-green-600" />,
      color: 'bg-green-100 dark:bg-green-900/50',
      textColor: 'text-gray-900 dark:text-green-100',
      descriptionColor: 'text-gray-700 dark:text-gray-300'
    },
    {
      view: 'MAP' as View,
      title: 'Safety Map',
      description: 'View and report unsafe areas.',
      icon: <MapIcon className="w-10 h-10 text-blue-600" />,
      color: 'bg-blue-100 dark:bg-blue-900/50',
      textColor: 'text-gray-900 dark:text-blue-100',
      descriptionColor: 'text-gray-700 dark:text-gray-300'
    },
    {
      view: 'RIGHTS' as View,
      title: 'Know Your Rights',
      description: 'Learn about your legal rights.',
      icon: <BookOpenIcon className="w-10 h-10 text-purple-600" />,
      color: 'bg-purple-100 dark:bg-purple-900/50',
      textColor: 'text-gray-900 dark:text-purple-100',
      descriptionColor: 'text-gray-700 dark:text-gray-300'
    },
    {
      view: 'CONTACTS' as View,
      title: 'Emergency Contacts',
      description: 'Manage your trusted contacts.',
      icon: <UserGroupIcon className="w-10 h-10 text-indigo-600" />,
      color: 'bg-indigo-100 dark:bg-indigo-900/50',
      textColor: 'text-gray-900 dark:text-indigo-100',
      descriptionColor: 'text-gray-700 dark:text-gray-300'
    },
    {
      view: 'GUARDIAN' as View,
      title: 'Guardian Mode',
      description: 'Activate background monitoring.',
      icon: <MicrophoneIcon className="w-10 h-10 text-yellow-600" />,
      color: 'bg-yellow-100 dark:bg-yellow-900/50',
      textColor: 'text-gray-900 dark:text-yellow-100',
      descriptionColor: 'text-gray-700 dark:text-gray-300'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">Welcome to Ulinzi</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">Your personal safety companion. How can we help you today?</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {features.map((feature) => (
          <button
            key={feature.view}
            onClick={() => setActiveView(feature.view)}
            className={`p-6 rounded-lg shadow-md flex items-center space-x-4 text-left hover:shadow-lg hover:scale-[1.02] transition-all duration-200 ${feature.color}`}
          >
            <div>{feature.icon}</div>
            <div>
              <h3 className={`text-lg font-semibold ${feature.textColor}`}>{feature.title}</h3>
              <p className={feature.descriptionColor}>{feature.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
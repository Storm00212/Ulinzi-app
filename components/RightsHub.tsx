import React, { useState } from 'react';
import type { RightsArticle } from '../types';
import { ChevronDownIcon } from '@heroicons/react/24/solid';

const articles: RightsArticle[] = [
  {
    id: '1',
    title: "Rights During Police Stops or Arrests",
    content: "You have the right to remain silent. You are not required to answer questions about where you are going or where you have been. You have the right to ask for a lawyer. Do not resist arrest, even if you believe it is unjust. Clearly state that you do not consent to a search of your person or belongings."
  },
  {
    id: '2',
    title: "How to Report GBV/Harassment",
    content: "1. Go to a safe place. 2. Report the incident to the nearest police station. There are often special gender desks to handle these cases. 3. Seek medical attention if needed. A doctor can fill out a P3 form, which is crucial evidence. 4. Contact a trusted friend, family member, or an NGO for support."
  },
  {
    id: '3',
    title: "Understanding the P3 Form",
    content: "The P3 form is a medical examination report that is a legal document used as evidence in court for cases of assault, including sexual assault. It must be filled out by a qualified medical professional at a designated government health facility. It is provided free of charge."
  }
];

const AccordionItem: React.FC<{ article: RightsArticle; isOpen: boolean; onClick: () => void; }> = ({ article, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-200 dark:border-gray-700">
      <h2>
        <button
          type="button"
          className="flex justify-between items-center w-full p-5 font-medium text-left text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          onClick={onClick}
          aria-expanded={isOpen}
        >
          <span>{article.title}</span>
          <ChevronDownIcon className={`w-6 h-6 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </h2>
      <div className={`p-5 border-t-0 dark:bg-gray-800 ${isOpen ? 'block' : 'hidden'}`}>
        <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">{article.content}</p>
      </div>
    </div>
  );
};

const RightsHub: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const handleClick = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-4">
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Know Your Rights Hub</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-1">Empower yourself with knowledge. Click a topic to learn more.</p>
      </div>
      <div className="bg-white dark:bg-gray-800/50 rounded-lg shadow-md overflow-hidden">
        {articles.map((article) => (
          <AccordionItem
            key={article.id}
            article={article}
            isOpen={openId === article.id}
            onClick={() => handleClick(article.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default RightsHub;
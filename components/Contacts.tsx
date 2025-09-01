import React, { useState, useEffect } from 'react';
import type { EmergencyContact } from '../types';
import { UserPlusIcon, TrashIcon, UserGroupIcon, BuildingOffice2Icon } from '@heroicons/react/24/solid';

export const policeContact: Readonly<EmergencyContact> = {
  id: 'default_police_999',
  name: 'Kenya Police Service',
  phone: '999',
};

const Contacts: React.FC = () => {
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    try {
      const storedContacts = localStorage.getItem('emergencyContacts');
      if (storedContacts) {
        setContacts(JSON.parse(storedContacts));
      }
    } catch (error) {
      console.error("Failed to parse contacts from localStorage", error);
      setContacts([]);
    }
  }, []);

  const updateLocalStorage = (updatedContacts: EmergencyContact[]) => {
    localStorage.setItem('emergencyContacts', JSON.stringify(updatedContacts));
  };

  const handleAddContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && phone.trim()) {
      const newContact: EmergencyContact = {
        id: Date.now().toString(),
        name: name.trim(),
        phone: phone.trim(),
      };
      const updatedContacts = [...contacts, newContact];
      setContacts(updatedContacts);
      updateLocalStorage(updatedContacts);
      setName('');
      setPhone('');
    }
  };

  const handleDeleteContact = (id: string) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      const updatedContacts = contacts.filter(contact => contact.id !== id);
      setContacts(updatedContacts);
      updateLocalStorage(updatedContacts);
    }
  };

  return (
    <div className="space-y-6">
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md text-center">
        <div className="flex justify-center items-center space-x-3">
          <UserGroupIcon className="w-8 h-8 text-indigo-500" />
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Emergency Contacts</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          Add trusted contacts to notify in an emergency. The police are included by default.
        </p>
      </div>

      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <form onSubmit={handleAddContact} className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Add a New Personal Contact</h3>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Jane Doe"
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone Number</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g., 0712345678"
              className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center items-center space-x-2 py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-gray-400"
            disabled={!name.trim() || !phone.trim()}
          >
            <UserPlusIcon className="w-5 h-5" />
            <span>Add Contact</span>
          </button>
        </form>
      </div>

      <div className="space-y-3">
        {/* Default Contact */}
        <div className="p-4 bg-blue-50 dark:bg-gray-700/50 rounded-lg shadow-md flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <BuildingOffice2Icon className="w-6 h-6 text-blue-500" />
            <div>
              <p className="font-semibold text-gray-900 dark:text-gray-100">{policeContact.name}</p>
              <p className="text-gray-600 dark:text-gray-300">{policeContact.phone}</p>
            </div>
          </div>
          <span className="text-xs font-medium text-gray-500 dark:text-gray-400">Default</span>
        </div>

        {/* User-added Contacts */}
        {contacts.length > 0 ? (
          contacts.map(contact => (
            <div key={contact.id} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-md flex justify-between items-center">
              <div>
                <p className="font-semibold text-gray-900 dark:text-gray-100">{contact.name}</p>
                <p className="text-gray-600 dark:text-gray-300">{contact.phone}</p>
              </div>
              <button
                onClick={() => handleDeleteContact(contact.id)}
                className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full"
                aria-label={`Delete ${contact.name}`}
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            </div>
          ))
        ) : (
          <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <p className="text-gray-500 dark:text-gray-400">You have no personal emergency contacts saved.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Contacts;
'use client';

import { useState, useEffect } from 'react';

export default function OnboardingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [language, setLanguage] = useState('English');
  const [persona, setPersona] = useState('Neutral');
  const [lawyerConsent, setLawyerConsent] = useState(false);

  const isLawyerPersona = persona === 'Lawyer';

  useEffect(() => {
    const onboardingComplete = localStorage.getItem('onboardingComplete');
    if (!onboardingComplete) {
      setIsOpen(true);
    }
  }, []);

  const handleSave = async () => {
    if (isLawyerPersona && !lawyerConsent) {
        alert('You must acknowledge the disclaimer to proceed with the Lawyer persona.');
        return;
    }

    const preferences = { name, location, language, persona, lawyer_consent: lawyerConsent };
    try {
      const response = await fetch('http://localhost:8000/preferences/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(preferences),
      });
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      console.log('Preferences saved:', data);
      localStorage.setItem('onboardingComplete', 'true');
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to save preferences:', error);
      // Optionally, show an error message to the user
    }
  };

  const handleSkip = () => {
    localStorage.setItem('onboardingComplete', 'true');
    setIsOpen(false);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">Welcome!</h2>
        <p className="mb-6">Let's personalize your experience. These settings can be changed later.</p>
        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location / Jurisdiction</label>
            <input type="text" id="location" value={location} onChange={(e) => setLocation(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="language" className="block text-sm font-medium text-gray-700">Preferred Language</label>
            <select id="language" value={language} onChange={(e) => setLanguage(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <option>English</option>
              <option>Hindi</option>
              <option>Kannada</option>
            </select>
          </div>
          <div>
            <label htmlFor="persona" className="block text-sm font-medium text-gray-700">AI Role/Persona</label>
            <select id="persona" value={persona} onChange={(e) => setPersona(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
              <option>Friend</option>
              <option>Lawyer</option>
              <option>Negotiator</option>
              <option>Coach</option>
              <option>Neutral</option>
            </select>
          </div>
          {isLawyerPersona && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fillRule="evenodd" d="M8.257 3.099c.636-1.214 2.852-1.214 3.488 0l6.293 12.012c.636 1.214-.474 2.639-1.744 2.639H3.707c-1.27 0-2.38-1.425-1.744-2.639L8.257 3.099zM10 12a1 1 0 110-2 1 1 0 010 2zm-1-4a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-yellow-700">
                    You have selected the "Lawyer" persona. Please be advised that this AI is not a licensed legal professional and cannot provide legal advice. All information should be considered for informational purposes only.
                  </p>
                  <div className="mt-2">
                    <input id="consent" name="consent" type="checkbox" checked={lawyerConsent} onChange={(e) => setLawyerConsent(e.target.checked)} className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                    <label htmlFor="consent" className="ml-2 text-sm text-gray-900">I acknowledge and agree to this disclaimer.</label>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="mt-8 flex justify-end space-x-4">
          <button onClick={handleSkip} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">Skip</button>
          <button
            onClick={handleSave}
            disabled={isLawyerPersona && !lawyerConsent}
            className={`px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-md hover:bg-indigo-700 ${isLawyerPersona && !lawyerConsent ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  );
}

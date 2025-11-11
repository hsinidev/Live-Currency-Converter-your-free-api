import React, { useState, useCallback, useRef } from 'react';
import Modal from './Modal';

interface ThemeLayoutProps {
  children: React.ReactNode;
}

const MODAL_CONTENT: { [key: string]: { title: string; content: React.ReactNode } } = {
  about: {
    title: 'About Us',
    content: (
      <p>
        This Live Currency Converter is a modern web application designed to provide real-time, accurate currency conversions. Built with React and Tailwind CSS, it leverages live data from financial APIs to ensure you have the most up-to-date information for your financial needs. This project was developed by HSINI MOHAMED as a showcase of modern frontend engineering and UI/UX design.
      </p>
    ),
  },
  contact: {
    title: 'Contact Information',
    content: (
      <div>
        <p>For inquiries, collaborations, or feedback, please reach out:</p>
        <ul className="list-disc list-inside mt-4 space-y-2">
          <li><strong>Email:</strong> hsini.web@gmail.com</li>
          <li><strong>Website:</strong> doodax.com</li>
          <li><strong>GitHub:</strong> <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">github.com/hsinidev</a></li>
        </ul>
      </div>
    ),
  },
  guide: {
    title: 'User Guide',
    content: (
      <div className="space-y-4">
        <p>Using the converter is simple and instant:</p>
        <ol className="list-decimal list-inside space-y-2">
          <li><strong>Enter Amount:</strong> Type the amount of money you wish to convert in the "Amount" field.</li>
          <li><strong>Select Currencies:</strong> Choose the currency you are converting from ("From") and the currency you are converting to ("To") using the dropdown menus.</li>
          <li><strong>View Result:</strong> The converted amount is displayed instantly. The tool automatically fetches live rates for you.</li>
          <li><strong>Swap:</strong> Use the swap button (⇄) to quickly reverse the source and target currencies.</li>
        </ol>
      </div>
    ),
  },
  privacy: { title: 'Privacy Policy', content: <p>Your privacy is important to us. This application does not collect, store, or transmit any personal data. It does not require any personal information or API keys to function.</p> },
  terms: { title: 'Terms of Service', content: <p>This tool is provided for informational purposes only. While we strive to provide accurate data by using reliable APIs, we do not guarantee the accuracy, timeliness, or completeness of any information. We are not liable for any losses or damages arising from the use of this tool. Use at your own risk.</p> },
  dmca: { title: 'DMCA Policy', content: <p>We respect the intellectual property rights of others. If you believe that any content on this site infringes upon your copyright, please contact us at hsini.web@gmail.com with a detailed description of the alleged infringement. All content, including the SEO article and design, is originally generated for this project.</p> },
};

const ThemeLayout: React.FC<ThemeLayoutProps> = ({ children }) => {
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const mobileMenuRef = useRef<HTMLSelectElement>(null);

  const openModal = useCallback((modalKey: string) => {
    setActiveModal(modalKey);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const handleMobileMenuChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const modalKey = e.target.value;
    if (modalKey) {
        openModal(modalKey);
        if (mobileMenuRef.current) {
            mobileMenuRef.current.value = ""; // Reset dropdown to placeholder
        }
    }
  };

  const navLinks = ['About', 'Guide', 'Contact', 'Privacy', 'Terms', 'DMCA'];

  return (
    <div className="relative min-h-screen bg-black text-gray-200 font-sans flex flex-col">
      <header className="bg-black bg-opacity-50 backdrop-blur-md sticky top-0 z-10 border-b border-gray-800">
        <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-white">
            <span className="text-cyan-400">Live</span> Currency Converter
          </h1>
          <div className="hidden md:flex space-x-4">
            {navLinks.map(link => (
              <button key={link} onClick={() => openModal(link.toLowerCase())} className="text-gray-300 hover:text-cyan-400 transition-colors duration-200">{link}</button>
            ))}
          </div>
           <div className="md:hidden">
            <select ref={mobileMenuRef} onChange={handleMobileMenuChange} defaultValue="" className="bg-gray-800 border border-gray-700 rounded-md p-2 text-white">
              <option value="" disabled>Menu</option>
              {navLinks.map(link => <option key={link} value={link.toLowerCase()}>{link}</option>)}
            </select>
          </div>
        </nav>
      </header>
      
      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-black bg-opacity-50 backdrop-blur-md border-t border-gray-800 py-6">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p className="mb-2">
            <a href="https://github.com/hsinidev" target="_blank" rel="noopener noreferrer" className="font-bold text-[#FFD700] hover:text-yellow-300 transition-colors">
              Powered by HSINI MOHAMED
            </a>
          </p>
          <p className="text-sm">doodax.com | hsini.web@gmail.com</p>
        </div>
      </footer>

      {activeModal && MODAL_CONTENT[activeModal] && (
        <Modal
          isOpen={!!activeModal}
          onClose={closeModal}
          title={MODAL_CONTENT[activeModal].title}
        >
          {MODAL_CONTENT[activeModal].content}
        </Modal>
      )}
    </div>
  );
};

export default ThemeLayout;
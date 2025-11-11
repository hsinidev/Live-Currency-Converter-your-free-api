import React from 'react';
import ThemeLayout from './components/ThemeLayout';
import CurrencyConverterTool from './components/CurrencyConverterTool';
import SeoArticle from './components/SeoArticle';

const App: React.FC = () => {
  return (
    <ThemeLayout>
      <div className="container mx-auto px-4 py-12 md:py-16">
        <CurrencyConverterTool />
        <div className="my-16 md:my-24 border-t border-gray-700"></div>
        <SeoArticle />
      </div>
    </ThemeLayout>
  );
};

export default App;
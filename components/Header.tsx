
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-cimed-yellow shadow-md p-4 sticky top-0 z-50">
      <div className="max-w-2xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-cimed-blue text-white font-bold p-1 rounded">CIMED</div>
          <h1 className="text-cimed-blue font-bold text-xl tracking-tight">CUIDA AI</h1>
        </div>
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center border-2 border-cimed-blue overflow-hidden">
           <img src="https://picsum.photos/100/100" alt="Avatar" />
        </div>
      </div>
    </header>
  );
};

export default Header;

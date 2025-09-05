
import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center">
    <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
      AI Background Remover
    </h1>
    <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
      Instantly remove the background from any image with perfect quality. Upload your photo to get started.
    </p>
  </header>
);

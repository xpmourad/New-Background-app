
import React from 'react';

interface ImageDisplayProps {
  title: string;
  imageUrl: string;
}

export const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl }) => (
  <div className="w-full">
    <h3 className="text-xl font-semibold text-center mb-4 text-gray-300">{title}</h3>
    <div className="relative w-full aspect-square bg-gray-800 rounded-2xl overflow-hidden shadow-lg">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-full object-contain"
      />
    </div>
  </div>
);

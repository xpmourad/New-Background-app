
import React, { useState, useCallback } from 'react';
import { removeBackground } from './services/geminiService';
import { ImageFile } from './types';
import { Header } from './components/Header';
import { ImageUpload } from './components/ImageUpload';
import { ImageDisplay } from './components/ImageDisplay';
import { ActionButton } from './components/ActionButton';
import { Loader } from './components/Loader';
import { DownloadIcon, RefreshIcon, MagicIcon } from './components/IconComponents';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<ImageFile | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage({
        name: file.name,
        type: file.type,
        dataUrl: reader.result as string,
      });
      setProcessedImage(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveBackground = useCallback(async () => {
    if (!originalImage) return;

    setIsLoading(true);
    setError(null);
    setProcessedImage(null);

    try {
      const base64Data = originalImage.dataUrl.split(',')[1];
      const result = await removeBackground(base64Data, originalImage.type);
      if (result) {
        setProcessedImage(result);
      } else {
        setError('Failed to process image. The AI could not return a valid image.');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while removing the background. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage]);

  const handleReset = () => {
    setOriginalImage(null);
    setProcessedImage(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-6xl">
        <Header />
        <main className="mt-8">
          {!originalImage ? (
            <ImageUpload onImageUpload={handleImageUpload} />
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8">
                <ImageDisplay title="Original Image" imageUrl={originalImage.dataUrl} />
                <div className="relative w-full aspect-square bg-gray-800 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-600">
                  {isLoading && <Loader />}
                  {error && !isLoading && (
                    <div className="text-center text-red-400 p-4">
                      <p>Error:</p>
                      <p>{error}</p>
                    </div>
                  )}
                  {processedImage && !isLoading && (
                    <ImageDisplay title="Background Removed" imageUrl={processedImage} />
                  )}
                  {!processedImage && !isLoading && !error && (
                    <div className="text-center text-gray-400">
                       <MagicIcon className="w-16 h-16 mx-auto mb-4 text-gray-500" />
                      <h3 className="text-xl font-semibold">Result will appear here</h3>
                      <p>Click "Remove Background" to start</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <ActionButton
                  onClick={handleRemoveBackground}
                  disabled={isLoading}
                  className="bg-indigo-600 hover:bg-indigo-500"
                >
                  <MagicIcon className="w-5 h-5 mr-2" />
                  {isLoading ? 'Processing...' : 'Remove Background'}
                </ActionButton>

                {processedImage && (
                  <a href={processedImage} download={`bg-removed-${originalImage.name}`}>
                    <ActionButton className="bg-green-600 hover:bg-green-500">
                      <DownloadIcon className="w-5 h-5 mr-2" />
                      Download Image
                    </ActionButton>
                  </a>
                )}

                <ActionButton
                  onClick={handleReset}
                  className="bg-gray-600 hover:bg-gray-500"
                >
                  <RefreshIcon className="w-5 h-5 mr-2" />
                  Start Over
                </ActionButton>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default App;

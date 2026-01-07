
import React from 'react';
import { ImageIcon, ErrorIcon, SparklesIcon } from './Icons';

interface ResultDisplayProps {
  isLoading: boolean;
  error: string | null;
  editedImage: string | null;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ isLoading, error, editedImage }) => {
  const LoadingState = () => (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-stone-400 animate-pulse">
      <SparklesIcon className="w-16 h-16 text-emerald-500" />
      <p className="text-lg font-medium">Gemini is thinking...</p>
      <p className="text-sm text-center">Your masterpiece is being crafted. This might take a moment.</p>
    </div>
  );

  const ErrorState = () => (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-red-400">
      <ErrorIcon />
      <p className="text-lg font-semibold">An Error Occurred</p>
      <p className="text-sm text-center text-stone-400">{error}</p>
    </div>
  );

  const InitialState = () => (
    <div className="flex flex-col items-center justify-center h-full gap-4 text-stone-500">
      <ImageIcon />
      <p className="text-lg font-medium">Your edited image will appear here</p>
      <p className="text-sm">Upload an image and provide a prompt to get started.</p>
    </div>
  );

  const ResultImage = () => (
    <img src={editedImage!} alt="Edited result" className="object-contain h-full w-full rounded-lg" />
  );

  const renderContent = () => {
    if (isLoading) return <LoadingState />;
    if (error) return <ErrorState />;
    if (editedImage) return <ResultImage />;
    return <InitialState />;
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-medium text-stone-300">Edited Result</h2>
      <div className="w-full min-h-[16rem] lg:h-[calc(100%-2.5rem)] bg-stone-900 border border-stone-800 rounded-lg flex items-center justify-center p-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default ResultDisplay;

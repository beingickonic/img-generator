
import React, { useState, useCallback } from 'react';
import { editImage } from './services/geminiService';
import { fileToGenerativePart } from './utils/fileUtils';
import ImageHandler from './components/ImageHandler';
import ResultDisplay from './components/ResultDisplay';
import { MagicWandIcon } from './components/Icons';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = (file: File | null) => {
    setOriginalImage(file);
    setEditedImage(null);
    setError(null);
  };

  const handleGenerate = useCallback(async () => {
    if (!originalImage || !prompt) {
      setError('Please select an image and enter a prompt.');
      return;
    }

    setIsLoading(true);
    setEditedImage(null);
    setError(null);

    try {
      const imagePart = await fileToGenerativePart(originalImage);
      const resultBase64 = await editImage(imagePart.inlineData.data, imagePart.inlineData.mimeType, prompt);
      if (resultBase64) {
        setEditedImage(`data:image/png;base64,${resultBase64}`);
      } else {
        throw new Error("The model did not return an image. Please try a different prompt.");
      }
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);

  return (
    <div className="min-h-screen bg-stone-950 text-stone-200 font-sans">
      <header className="bg-stone-900/50 backdrop-blur-sm p-4 border-b border-stone-800 sticky top-0 z-10">
        <h1 className="text-2xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400">
          Gemini Image Editor
        </h1>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col gap-6">
            <ImageHandler onImageSelect={handleImageSelect} image={originalImage} />
            
            <div className="flex flex-col gap-4">
              <label htmlFor="prompt" className="text-lg font-medium text-stone-300">
                Editing Prompt
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., 'Add a retro filter' or 'Make the sky look like a galaxy'"
                className="w-full p-3 bg-stone-900 border border-stone-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors h-28 resize-none"
                disabled={isLoading}
              />
              <button
                onClick={handleGenerate}
                disabled={isLoading || !originalImage || !prompt}
                className="w-full flex items-center justify-center gap-3 bg-emerald-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-emerald-500 disabled:bg-stone-700 disabled:text-stone-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-emerald-500/50"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating...
                  </>
                ) : (
                  <>
                    <MagicWandIcon />
                    Generate Edit
                  </>
                )}
              </button>
            </div>
          </div>
          
          <ResultDisplay
            isLoading={isLoading}
            error={error}
            editedImage={editedImage}
          />
        </div>
      </main>
      
      <footer className="text-center p-4 mt-8 text-stone-500 text-sm border-t border-stone-800">
        <p>Powered by Google Gemini. Not for production use.</p>
      </footer>
    </div>
  );
};

export default App;

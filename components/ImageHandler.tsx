
import React, { useState, useCallback, useMemo } from 'react';
import { UploadIcon } from './Icons';

interface ImageHandlerProps {
  onImageSelect: (file: File | null) => void;
  image: File | null;
}

const ImageHandler: React.FC<ImageHandlerProps> = ({ onImageSelect, image }) => {
  const [isDragging, setIsDragging] = useState(false);
  const previewUrl = useMemo(() => (image ? URL.createObjectURL(image) : null), [image]);

  const handleFileChange = (files: FileList | null) => {
    if (files && files.length > 0) {
      onImageSelect(files[0]);
    }
  };

  const onDragEnter = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const onDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFileChange(e.dataTransfer.files);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-medium text-stone-300">Original Image</h2>
      <label
        htmlFor="image-upload"
        className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-300
          ${isDragging ? 'border-emerald-500 bg-emerald-900/20' : 'border-stone-700 hover:border-stone-500 bg-stone-900'}`}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        {previewUrl ? (
          <img src={previewUrl} alt="Preview" className="object-contain h-full w-full rounded-lg" />
        ) : (
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-stone-400">
            <UploadIcon />
            <p className="mb-2 text-sm"><span className="font-semibold">Click to upload</span> or drag and drop</p>
            <p className="text-xs">PNG, JPG, GIF up to 10MB</p>
          </div>
        )}
        <input
          id="image-upload"
          type="file"
          className="hidden"
          accept="image/png, image/jpeg, image/gif, image/webp"
          onChange={(e) => handleFileChange(e.target.files)}
        />
      </label>
    </div>
  );
};

export default ImageHandler;

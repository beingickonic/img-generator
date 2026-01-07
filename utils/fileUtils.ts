
interface GenerativePart {
  inlineData: {
    data: string;
    mimeType: string;
  };
}

/**
 * Converts a File object to a format suitable for the Gemini API.
 * @param file The File object to convert.
 * @returns A promise that resolves to a GenerativePart object.
 */
export const fileToGenerativePart = async (file: File): Promise<GenerativePart> => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      // The result includes the data URL prefix, so we need to remove it.
      const base64String = (reader.result as string).split(',')[1];
      resolve(base64String);
    };
    reader.readAsDataURL(file);
  });

  const base64Data = await base64EncodedDataPromise;
  
  return {
    inlineData: {
      data: base64Data,
      mimeType: file.type,
    },
  };
};

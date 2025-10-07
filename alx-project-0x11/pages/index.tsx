import ImageCard from "@/components/common/ImageCard";
import { ImageProps } from "@/interfaces";
import React, { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [generatedImages, setGeneratedImages] = useState<ImageProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }

    setIsLoading(true);
    
    try {
      const resp = await fetch('/api/generate-image', {
        method: 'POST',
        body: JSON.stringify({
          prompt
        }),
        headers: {
          'Content-type': 'application/json'
        }
      });

      if (!resp.ok) {
        const errorData = await resp.json();
        throw new Error(errorData.error || 'Failed to generate image');
      }

      const data = await resp.json();
      setIsLoading(false);
      
      if (data?.message) {
        setImageUrl(data.message);
        setGeneratedImages((prev) => [...prev, { imageUrl: data.message, prompt }]);
        setPrompt(""); // Clear the input after successful generation
      }
    } catch (error) {
      console.error('Error generating image:', error);
      setIsLoading(false);
      alert('Failed to generate image. Please try again.');
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-4">
          Generate stunning images based on your prompts!
        </p>

        <div className="w-full max-w-md">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !isLoading) {
                handleGenerateImage();
              }
            }}
            disabled={isLoading}
          />
          <button
            onClick={handleGenerateImage}
            disabled={isLoading}
            className={`w-full p-3 text-white rounded-lg transition duration-200 ${
              isLoading 
                ? 'bg-blue-400 cursor-not-allowed' 
                : 'bg-blue-600 hover:bg-blue-700'
            }`}
          >
            {isLoading ? "Loading..." : "Generate Image"}
          </button>
        </div>

        {imageUrl && (
          <div className="mt-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-3 text-center">Current Image</h2>
            <ImageCard 
              action={() => setImageUrl(imageUrl)} 
              imageUrl={imageUrl} 
              prompt={generatedImages[generatedImages.length - 1]?.prompt || prompt} 
            />
          </div>
        )}
      </div>
      
      {generatedImages.length ? (
        <div className="mt-8 w-full max-w-6xl">
          <h3 className="text-2xl font-semibold text-center mb-6">Generated Images ({generatedImages.length})</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 border-2 border-gray-300 rounded-lg p-4 max-w-full overflow-y-auto h-96 bg-white">
            {generatedImages?.map(({ imageUrl, prompt }: ImageProps, index) => (
              <ImageCard
                action={() => setImageUrl(imageUrl)}
                imageUrl={imageUrl}
                prompt={prompt}
                key={index}
                width="w-full"
                height="h-40"
              />
            ))}
          </div>
        </div>
      ) : ""}
    </div>
  );
};

export default Home;
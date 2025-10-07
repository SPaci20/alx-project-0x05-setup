import ImageCard from "@/components/common/ImageCard";
import { ImageProps } from "@/interfaces";
import React, { useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const [generatedImages, setGeneratedImages] = useState<ImageProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt");
      return;
    }

    setIsLoading(true);
    setError("");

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
      
      if (data.message) {
        const newImage: ImageProps = {
          imageUrl: data.message,
          prompt: prompt
        };
        
        setImageUrl(data.message);
        setGeneratedImages(prev => [newImage, ...prev]);
        setPrompt(""); // Clear the input after successful generation
      } else {
        throw new Error('No image URL received from API');
      }
    } catch (error) {
      console.error('Error generating image:', error);
      setError(error instanceof Error ? error.message : 'Failed to generate image');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageClick = (imagePath: string) => {
    console.log("Image clicked:", imagePath);
    setImageUrl(imagePath);
  };

  const clearGeneratedImages = () => {
    setGeneratedImages([]);
    setImageUrl("");
    setError("");
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center w-full max-w-4xl">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-4">
          Generate stunning images using GPT-4 based on your prompts!
        </p>

        {/* Error Display */}
        {error && (
          <div className="w-full max-w-md mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* Input Section */}
        <div className="w-full max-w-md mb-8">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here (e.g., 'a beautiful sunset over mountains')..."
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
            {isLoading ? "Generating..." : "Generate Image"}
          </button>
        </div>

        {/* Currently Displayed Image */}
        {imageUrl && (
          <div className="mb-8 w-full max-w-2xl">
            <h2 className="text-2xl font-semibold mb-4 text-center">Latest Generated Image</h2>
            <ImageCard 
              action={handleImageClick} 
              imageUrl={imageUrl} 
              prompt={generatedImages[0]?.prompt || prompt} 
            />
          </div>
        )}

        {/* Generated Images Gallery */}
        {generatedImages.length > 0 && (
          <div className="w-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-semibold">Generated Images ({generatedImages.length})</h2>
              <button
                onClick={clearGeneratedImages}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
              >
                Clear All
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {generatedImages.map((image, index) => (
                <ImageCard
                  key={index}
                  action={handleImageClick}
                  imageUrl={image.imageUrl}
                  prompt={image.prompt}
                  width="300px"
                />
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {generatedImages.length === 0 && !imageUrl && !isLoading && !error && (
          <div className="text-center text-gray-500 mt-8">
            <p>No images generated yet. Enter a prompt above to get started!</p>
            <p className="text-sm mt-2">Try prompts like: "a cat wearing a hat", "futuristic cityscape", "waterfall in the jungle"</p>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center text-gray-500 mt-8">
            <p>Generating your image... This may take a few seconds.</p>
            <div className="mt-4 flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
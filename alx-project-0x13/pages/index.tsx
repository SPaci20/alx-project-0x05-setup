import ImageCard from "@/components/common/ImageCard";
import useFetchData from "@/hooks/useFetchData";
import { ImageProps } from "@/interfaces";
import React, { useEffect, useState } from "react";

const Home: React.FC = () => {
  const [prompt, setPrompt] = useState<string>("");
  const [imageUrl, setImageUrl] = useState<string>("");
  const { isLoading, responseData, generatedImages, fetchData, error } = useFetchData<any, { prompt: string }>();

  const handleGenerateImage = () => {
    if (!prompt.trim()) {
      alert("Please enter a prompt");
      return;
    }
    fetchData('/api/generate-image', { prompt });
  }

  useEffect(() => {
    if (responseData?.message) {
      setImageUrl(responseData.message);
      // Clear the prompt after successful generation
      setPrompt("");
    }
  }, [responseData]);

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-4">
          Generate stunning images based on your prompts!
        </p>

        {/* Error Display */}
        {error && (
          <div className="w-full max-w-md mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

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
      
      {generatedImages.length > 0 ? (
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
      ) : (
        !isLoading && (
          <div className="text-center text-gray-500 mt-8">
            <p>No images generated yet. Enter a prompt above to get started!</p>
          </div>
        )
      )}
    </div>
  );
};

export default Home;
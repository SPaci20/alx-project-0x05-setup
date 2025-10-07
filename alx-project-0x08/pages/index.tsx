import ImageCard from "@/components/common/ImageCard";
import { ImageProps } from "@/interfaces";
import { useState } from "react";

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

    console.log("Generating Images");
    setIsLoading(true);

    // Simulate API call to generate image
    try {
      // In a real application, you would call your image generation API here
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For demo purposes, we'll use a placeholder image
      const newImageUrl = `https://picsum.photos/seed/${Date.now()}/600/400`;
      const newImage: ImageProps = {
        imageUrl: newImageUrl,
        prompt: prompt
      };

      setImageUrl(newImageUrl);
      setGeneratedImages(prev => [newImage, ...prev]);
      
      // Clear the prompt after generation
      setPrompt("");
      
    } catch (error) {
      console.error("Error generating image:", error);
      alert("Failed to generate image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageClick = (imagePath: string) => {
    console.log("Image clicked:", imagePath);
    // You can implement additional functionality here, like opening a modal
    // or navigating to a detailed view
    setImageUrl(imagePath);
  };

  const clearGeneratedImages = () => {
    setGeneratedImages([]);
    setImageUrl("");
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-4">
      <div className="flex flex-col items-center w-full max-w-4xl">
        <h1 className="text-4xl font-bold mb-2">Image Generation App</h1>
        <p className="text-lg text-gray-700 mb-4">
          Generate stunning images based on your prompts!
        </p>

        {/* Input Section */}
        <div className="w-full max-w-md mb-8">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your prompt here..."
            className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !isLoading) {
                handleGenerateImage();
              }
            }}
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

        {/* Currently Displayed Image */}
        {imageUrl && (
          <div className="mb-8">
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
        {generatedImages.length === 0 && !imageUrl && !isLoading && (
          <div className="text-center text-gray-500 mt-8">
            <p>No images generated yet. Enter a prompt above to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
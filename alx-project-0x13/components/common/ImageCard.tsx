import { GeneratedImageProps } from "@/interfaces";

const ImageCard: React.FC<GeneratedImageProps> = ({ 
  imageUrl, 
  prompt, 
  width, 
  height, 
  action 
}) => {
  return (
    <div 
      onClick={() => action(imageUrl)} 
      className={`border border-gray-200 rounded-lg p-3 hover:cursor-pointer hover:shadow-lg transition-shadow duration-200 bg-white ${
        width === "w-full" ? "w-full" : ""
      }`}
    >
      <img 
        src={imageUrl} 
        alt={prompt} 
        className={`${width || "w-full"} ${height || "h-48"} rounded-lg shadow-md object-cover`}
      />
      <h2 className="text-sm font-semibold mt-2 text-gray-800">Your Prompt:</h2>
      <p className="text-xs text-gray-600 mt-1 line-clamp-2">{prompt}</p>
    </div>
  );
};

export default ImageCard;
import { GeneratedImageProps } from "@/interfaces";

const ImageCard: React.FC<GeneratedImageProps> = ({ imageUrl, prompt, width, action }) => {
  return (
    <div 
      onClick={() => action(imageUrl)} 
      className="mt-6 border border-gray-200 rounded-lg p-4 hover:cursor-pointer hover:shadow-lg transition-shadow duration-200 bg-white"
    >
      <img 
        src={imageUrl} 
        alt={prompt} 
        className={`w-full rounded-lg shadow-md object-cover ${width ? 'h-48' : 'h-64'}`}
      />
      <h2 className={`${width ? 'text-sm' : 'text-xl'} font-semibold mt-3 text-gray-800`}>Your Prompt:</h2>
      <p className={`${width ? 'text-xs' : 'text-lg'} text-gray-600 mt-1 line-clamp-2`}>{prompt}</p>
    </div>
  )
}

export default ImageCard;
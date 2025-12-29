import { useNavigate } from "react-router-dom";
import icon from "../../public/images/icon.jpeg";
const WhoIsWatching = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center text-white">
      
      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-light mb-16">
        Who&apos;s Watching?
      </h1>

      {/* Single Profile */}
      <div
        onClick={() => navigate("/home")}
        className="group cursor-pointer flex flex-col items-center"
      >
        {/* Avatar */}
        <div
          className="w-36 h-36 md:w-40 md:h-40 rounded-md overflow-hidden
                     border-4 border-transparent
                     group-hover:border-white transition-all duration-300"
        >
          <img
            src={icon}
            alt="Designer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Name */}
        <p
          className="mt-5 text-xl text-gray-400
                     group-hover:text-white transition"
        >
          Designer
        </p>
      </div>
    </div>
  );
};

export default WhoIsWatching;

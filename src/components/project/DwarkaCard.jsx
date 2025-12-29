import React from "react";
import { useNavigate } from "react-router-dom";
import { dwarkaSeries } from "../../data/dwarka";

const DwarkaCard = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/dwarka/${dwarkaSeries.id}`);
  };

  return (
    <div
      onClick={handleClick}
      className="w-72 cursor-pointer group relative rounded-xl overflow-hidden shadow-2xl hover:scale-105 transition-all duration-500"
    >
      <img
        src={dwarkaSeries.poster}
        alt={dwarkaSeries.title}
        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
      />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
        <div>
          <h3 className="text-white font-bold text-lg">{dwarkaSeries.title}</h3>
          <p className="text-gray-200 text-sm line-clamp-2">{dwarkaSeries.tagline}</p>
        </div>
      </div>
      {/* Top Pick Badge */}
      <div className="absolute top-3 right-3 bg-[#E50914] text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">
        Top Pick
      </div>
    </div>
  );
};

export default DwarkaCard;

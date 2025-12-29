import React from "react";
import { dwarkaSeries } from "../data/dwarka";

const DwarkaPage = () => {
  return (
    <div className="bg-gradient-to-b from-indigo-900 to-black min-h-screen text-white px-6 py-8">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* Poster */}
        <img
          src={dwarkaSeries.poster}
          alt={dwarkaSeries.title}
          className="w-full lg:w-1/3 rounded-2xl shadow-2xl"
        />
        {/* Info */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-4xl lg:text-5xl font-bold">{dwarkaSeries.title}</h1>
          <p className="text-yellow-400 italic">{dwarkaSeries.tagline}</p>
          <div className="flex gap-2 flex-wrap">
            {dwarkaSeries.genre.map((g, i) => (
              <span key={i} className="bg-indigo-800 px-3 py-1 rounded-full text-sm">{g}</span>
            ))}
          </div>
          <p className="mt-2 text-gray-300">{dwarkaSeries.language}</p>
          <div className="flex gap-2 mt-2">
            {dwarkaSeries.badges.map((badge, i) => (
              <span key={i} className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm">{badge}</span>
            ))}
          </div>
          <video controls src={dwarkaSeries.video} className="mt-6 w-full rounded-xl shadow-xl"/>
        </div>
      </div>

      {/* Episodes */}
      <div className="max-w-6xl mx-auto mt-12">
        <h2 className="text-3xl font-semibold mb-6">Episodes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dwarkaSeries.episodes.map((ep, i) => (
            <div
              key={i}
              className="bg-indigo-800 rounded-xl p-4 hover:scale-105 hover:bg-indigo-700 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-bold mb-2">{ep.title}</h3>
              <p className="text-gray-300 text-sm">{ep.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DwarkaPage;

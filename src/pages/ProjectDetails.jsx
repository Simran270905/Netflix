import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import dwarka from "../assets/videos/dwarka.mp4";

/* ================= PROJECT DATA ================= */

const projectData = {
  1: {
    title: "Brand Identity for Tech Startup",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Branding",
    photos: [
      "/assets/project1-1.jpg",
      "/assets/project1-2.jpg",
      "/assets/project1-3.jpg",
    ],
    description:
      "Complete rebranding package including logo design, color palette, typography system, and UI kit for a Mumbai-based tech startup.",
    tools: ["Photoshop", "Illustrator", "Figma"],
  },
  2: {
    title: "E-commerce Poster Series",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Marketing",
    photos: [
      "/assets/project2-1.jpg",
      "/assets/project2-2.jpg",
      "/assets/project2-3.jpg",
    ],
    description:
      "Dynamic posters boosting online sales by 40% for multiple e-commerce campaigns.",
    tools: ["Photoshop", "Illustrator"],
  },
  3: {
    title: "Wedding Invitation Design",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Web Design",
    photos: [
      "/assets/project3-1.jpg",
      "/assets/project3-2.jpg",
      "/assets/project3-3.jpg",
    ],
    description:
      "Cultural Marathi-themed digital invites with animations for wedding events.",
    tools: ["Figma", "After Effects"],
  },
  4: {
    title: "App UI/UX Redesign",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "UI/UX",
    photos: [
      "/assets/project4-1.jpg",
      "/assets/project4-2.jpg",
      "/assets/project4-3.jpg",
    ],
    description:
      "Modernized interface for a fitness tracking mobile app, improving user engagement.",
    tools: ["Figma", "Adobe XD"],
  },
  5: {
    title: "Social Media Graphics Pack",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Graphics",
    photos: [
      "/assets/project5-1.jpg",
      "/assets/project5-2.jpg",
      "/assets/project5-3.jpg",
    ],
    description:
      "Monthly content kit for brand consistency across multiple social media platforms.",
    tools: ["Canva", "Photoshop"],
  },
  6: {
    title: "Packaging Design for Snacks",
    trailer: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Packaging",
    photos: [
      "/assets/project6-1.jpg",
      "/assets/project6-2.jpg",
      "/assets/project6-3.jpg",
    ],
    description:
      "Eye-catching snack boxes designed to stand out on shelves and attract customers.",
    tools: ["Illustrator", "Photoshop"],
  },
  7: {
    title: "DWARKADHISH: The Golden Abode",
    trailer: dwarka,
    category: "Mythology",
    photos: [
      "/assets/project7-1.jpg",
      "/assets/project7-2.jpg",
      "/assets/project7-3.jpg",
    ],
    description:
      "Epic Netflix-style series depicting the Bhagwat Saptah of Krishna in Dwarka.",
    tools: ["After Effects", "Premiere Pro"],
  },
};

/* ================= COMPONENT ================= */

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const project = projectData[Number(id)];

  const [showPhotos, setShowPhotos] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  /* ===== NEXT PROJECT LOGIC ===== */
  const projectIds = Object.keys(projectData).map(Number);
  const currentIndex = projectIds.indexOf(Number(id));
  const nextProjectId =
    projectIds[(currentIndex + 1) % projectIds.length];

  /* ===== VIDEO TYPE CHECK ===== */
  const isLocalVideo =
    typeof project?.trailer === "string" &&
    project.trailer.endsWith(".mp4");

  useEffect(() => {
    const timer = setTimeout(() => setShowPhotos(true), 8000);
    return () => clearTimeout(timer);
  }, [id]);

  const enterFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white text-2xl">
        Project not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      {/* BACK BUTTON */}
      <button
        onClick={() => navigate(-1)}
        className="fixed top-24 left-10 z-50 bg-black/80 backdrop-blur-md border border-gray-700 px-6 py-3 rounded-full hover:bg-[#E50914] transition"
      >
        ← Back
      </button>

      {/* ================= MAIN VIEW ================= */}
      <div className="relative h-screen overflow-hidden">
        {!showPhotos ? (
          /* ================= TRAILER ================= */
          <div className="absolute inset-0">
            {isLocalVideo ? (
              <video
                ref={videoRef}
                src={project.trailer}
                autoPlay
                muted
                loop
                playsInline
                onClick={enterFullscreen}
                className="w-full h-full object-cover"
              />
            ) : (
              <iframe
                src={`${project.trailer}?autoplay=1&mute=1&controls=0&rel=0&modestbranding=1`}
                className="w-full h-full"
                allow="autoplay; fullscreen"
                allowFullScreen
                title="Project Trailer"
              />
            )}

            {/* TITLE OVERLAY */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-center z-10">
              <div className="bg-black/70 backdrop-blur-md px-8 py-4 rounded-xl">
                <h1
                  onClick={() =>
                    navigate(`/project/${nextProjectId}`)
                  }
                  className="cursor-pointer text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#E50914] to-red-500 bg-clip-text text-transparent hover:scale-105 transition"
                >
                  {project.title}
                </h1>
                <p className="text-xl text-gray-300">
                  {project.category}
                </p>
              </div>
            </div>
          </div>
        ) : (
          /* ================= GALLERY ================= */
          <div className="w-full h-full flex items-center justify-center p-8">
            <div className="max-w-6xl w-full mx-auto text-center">
              <img
                src={project.photos[currentPhotoIndex]}
                alt=""
                onClick={() =>
                  navigate(`/project/${nextProjectId}`)
                }
                className="cursor-pointer w-full h-[70vh] object-contain rounded-2xl shadow-2xl mx-auto max-w-4xl hover:scale-[1.02] transition"
              />

              <div className="flex justify-center gap-3 mt-8">
                {project.photos.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() =>
                      navigate(`/project/${nextProjectId}`)
                    }
                    className={`w-3 h-3 rounded-full ${
                      currentPhotoIndex === idx
                        ? "bg-[#E50914]"
                        : "bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <h1
                onClick={() =>
                  navigate(`/project/${nextProjectId}`)
                }
                className="cursor-pointer mt-12 text-4xl font-bold bg-gradient-to-r from-[#E50914] to-red-500 bg-clip-text text-transparent hover:scale-105 transition"
              >
                {project.title}
              </h1>

              <p className="text-gray-300 mt-6 max-w-2xl mx-auto">
                {project.description}
              </p>

              <div className="flex justify-center gap-4 mt-8 flex-wrap">
                {project.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    onClick={() =>
                      navigate(`/project/${nextProjectId}`)
                    }
                    className="cursor-pointer bg-[#E50914]/20 text-[#E50914] px-4 py-2 rounded-full text-sm border border-[#E50914]/30 hover:bg-[#E50914]/40 transition"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;

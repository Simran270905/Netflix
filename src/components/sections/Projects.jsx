import { useNavigate } from "react-router-dom";
import icon from "../../../public/images/1.png";

/* ================= PROJECT DATA ================= */

const projects = [
  {
    id: 1,
    title: "Brand Identity for Tech Startup",
    img: "/assets/project1.jpg",
    desc: "Complete rebranding with logo, colors, and UI kit.",
    category: "Branding",
  },
  {
    id: 2,
    title: "E-commerce Poster Series",
    img: "/assets/project2.jpg",
    desc: "Dynamic posters boosting sales by 40%.",
    category: "Marketing",
  },
  {
    id: 3,
    title: "Wedding Invitation Design",
    img: "/assets/project3.jpg",
    desc: "Cultural Marathi-themed digital invites with animations.",
    category: "Web Design",
  },
  {
    id: 4,
    title: "App UI/UX Redesign",
    img: "/assets/project4.jpg",
    desc: "Modernized interface for fitness app.",
    category: "UI/UX",
  },
  {
    id: 5,
    title: "Social Media Graphics Pack",
    img: "/assets/project5.jpg",
    desc: "Monthly content kit for brand consistency.",
    category: "Graphics",
  },
  {
    id: 6,
    title: "Packaging Design for Snacks",
    img: "/assets/project6.jpg",
    desc: "Eye-catching boxes that stand out on shelves.",
    category: "Packaging",
  },
  {
    id: 7,
    title: "DWARKADHISH: The Golden Abode",
    img: icon,
    desc: "Epic Netflix-style series depicting the Bhagwat Saptah of Krishna in Dwarka.",
    category: "Mythology",
  },
];

/* ================= ROW STRUCTURE ================= */

const projectRows = [
  {
    title: "Top Picks for You",
    projects: [projects[0], projects[1], projects[6]],
  },
  {
    title: "Best Featured Work",
    projects: [projects[2], projects[3]],
  },
  {
    title: "Your Next Watch",
    projects: [projects[4], projects[5]],
  },
];

/* ================= COMPONENT ================= */

const ProjectsSection = () => {
  const navigate = useNavigate();

  const handleProjectClick = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  return (
    <section className="space-y-10 px-8 md:px-16 lg:px-24 py-14 bg-gradient-to-b from-black to-gray-900">
      {projectRows.map((row, rowIndex) => (
        <div key={rowIndex} className="space-y-5">
          {/* ================= ROW TITLE ================= */}
          <h2
            onClick={() => handleProjectClick(row.projects[0].id)}
            className="cursor-pointer text-3xl md:text-4xl font-bold pl-3 border-l-4 border-[#E50914] tracking-tight text-white drop-shadow-xl hover:text-[#E50914] transition"
          >
            {row.title}
          </h2>

          {/* ================= HORIZONTAL ROW ================= */}
          <div className="flex gap-5 overflow-x-auto pb-10 scrollbar-hide snap-x snap-mandatory">
            {row.projects.map((project) => (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => handleProjectClick(project.id)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleProjectClick(project.id)
                }
                className="flex-none w-80 snap-center group cursor-pointer relative overflow-hidden rounded-xl shadow-2xl hover:scale-105 transition-all duration-500 hover:shadow-[#E50914]/25 focus:outline-none focus:ring-2 focus:ring-[#E50914]"
              >
                {/* ================= IMAGE ================= */}
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* ================= CATEGORY BADGE ================= */}
                <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm text-[#E50914] text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                  {project.category}
                </div>

                {/* ================= FEATURED BADGE ================= */}
                {rowIndex === 0 && (
                  <div className="absolute top-4 right-4 z-10 bg-[#E50914] text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Top Pick
                  </div>
                )}

                {/* ================= HOVER OVERLAY ================= */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className="w-full">
                    <h3 className="font-bold text-xl mb-2 line-clamp-2 text-white">
                      {project.title}
                    </h3>
                    <p className="opacity-90 text-sm mb-3 text-white">
                      {project.desc}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <div className="w-2 h-2 bg-[#E50914] rounded-full animate-pulse"></div>
                      <span className="text-xs text-gray-300">
                        Watch Trailer
                      </span>
                    </div>
                  </div>
                </div>

                {/* ================= PLAY BUTTON ================= */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition">
                    <svg
                      className="w-8 h-8 ml-1 fill-white drop-shadow-lg"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default ProjectsSection;

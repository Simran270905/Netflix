const allProjects = [
  { 
    id: 1, 
    title: 'Brand Identity for Tech Startup', 
    img: '/assets/project1.jpg', 
    category: 'Branding',
    photos: ['/assets/project1-1.jpg', '/assets/project1-2.jpg', '/assets/project1-3.jpg']
  },
  { 
    id: 2, 
    title: 'E-commerce Poster Series', 
    img: '/assets/project2.jpg', 
    category: 'Marketing',
    photos: ['/assets/project2-1.jpg', '/assets/project2-2.jpg']
  },
  { 
    id: 3, 
    title: 'Wedding Invitation Design', 
    img: '/assets/project3.jpg', 
    category: 'Web Design',
    photos: ['/assets/project3-1.jpg', '/assets/project3-2.jpg', '/assets/project3-3.jpg']
  },
  { 
    id: 4, 
    title: 'App UI/UX Redesign', 
    img: '/assets/project4.jpg', 
    category: 'UI/UX',
    photos: ['/assets/project4-1.jpg', '/assets/project4-2.jpg']
  },
  { 
    id: 5, 
    title: 'Social Media Graphics Pack', 
    img: '/assets/project5.jpg', 
    category: 'Graphics',
    photos: ['/assets/project5-1.jpg', '/assets/project5-2.jpg']
  },
  { 
    id: 6, 
    title: 'Packaging Design for Snacks', 
    img: '/assets/project6.jpg', 
    category: 'Packaging',
    photos: ['/assets/project6-1.jpg', '/assets/project6-2.jpg']
  }
];

const AllProjectsModal = () => {
  return (
    <dialog id="projects-modal" className="bg-transparent backdrop-blur-sm w-full h-full p-8">
      <div className="bg-black/95 backdrop-blur-2xl rounded-3xl max-w-7xl max-h-[90vh] mx-auto overflow-y-auto border border-white/10">
        {/* Header */}
        <div className="sticky top-0 bg-black/95 backdrop-blur-md border-b border-white/10 p-8 rounded-t-3xl">
          <div className="flex justify-between items-center">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-[#E50914] to-red-400 bg-clip-text text-transparent">
              All Projects
            </h2>
            <button 
              onClick={() => document.getElementById('projects-modal').close()}
              className="text-2xl hover:text-[#E50914] transition-colors"
            >
              ×
            </button>
          </div>
          <p className="text-xl text-gray-300 mt-2">Complete collection of 6 premium projects</p>
        </div>

        {/* Netflix Grid */}
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.map((project) => (
            <div 
              key={project.id}
              className="group relative overflow-hidden rounded-2xl shadow-2xl hover:scale-105 transition-all duration-500 cursor-pointer bg-gradient-to-br from-gray-900/50 to-black/50 border border-white/10 hover:border-[#E50914]/50"
              onClick={() => window.location.href = `/project/${project.id}`}
            >
              <img 
                src={project.img} 
                alt={project.title}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Category Badge */}
              <div className="absolute top-4 left-4 z-10 bg-[#E50914]/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                {project.category}
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-6 flex flex-col justify-end">
                <h3 className="font-bold text-xl mb-2 line-clamp-2">{project.title}</h3>
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-2 h-2 bg-[#E50914] rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-300">Watch Trailer</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm opacity-75">{project.photos.length} Photos</span>
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all">
                    <svg className="w-6 h-6 ml-1 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  );
};

export default AllProjectsModal;

import { useState, useEffect } from 'react';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const heroImages = [
    '/assets/hero1.jpg',  // Brand identity showcase
    '/assets/hero2.jpg',  // Wedding design preview  
    '/assets/hero3.jpg',  // UI/UX mockups
    '/assets/hero4.jpg',  // Poster series
    '/assets/hero5.jpg'   // Packaging shots
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4000); // Change every 4 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className="relative h-screen flex items-center justify-start pl-8 md:pl-16 lg:pl-24 overflow-hidden">
      
      {/* Slideshow Background */}
      <div className="absolute inset-0">
        {heroImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-1000 ease-in-out ${
              index === currentSlide 
                ? 'opacity-100 scale-105 z-10' 
                : 'opacity-0 scale-95 z-0'
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
        
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/60 to-black/20 z-20" />
        
        {/* Slide Indicator */}
        <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 flex space-x-2 z-30">
          {heroImages.map((_, index) => (
            <div
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-500 ${
                index === currentSlide 
                  ? 'bg-[#E50914] scale-125 shadow-lg' 
                  : 'bg-white/40 hover:bg-white/60'
              }`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>

      {/* Main Content (Always on top) */}
      <div className="relative z-30 max-w-4xl space-y-6 pt-20">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-[#E50914] to-red-400 bg-clip-text text-transparent drop-shadow-2xl leading-tight">
          Harshada<br />
          Kadam
        </h1>
        <p className="text-xl md:text-2xl max-w-md leading-relaxed opacity-90 bg-black/40 backdrop-blur-sm p-4 rounded-xl">
          Graphic Designer crafting premium visuals that captivate and convert.
        </p>
        <div className="flex space-x-4 pt-4">
          
          <button 
            onClick={() => document.getElementById('projects-modal').showModal()}
            className="bg-[#E50914] hover:bg-red-500 px-8 py-3 rounded-md font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-red-500/25"
          >
            View Projects
          </button>

          <button className="border border-white/50 hover:bg-white hover:text-black px-8 py-3 rounded-md font-semibold transition-all duration-300 backdrop-blur-sm">
            About Me
          </button>
        </div>
        <div className="flex space-x-2 text-sm opacity-75 bg-black/50 backdrop-blur-sm px-4 py-2 rounded-full inline-flex">
          <span>Trending Now</span>
          <span>•</span>
          <span>1,247 Designers Watching</span>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-8 md:left-16 lg:left-24 text-sm opacity-75 z-30 bg-black/70 backdrop-blur-sm px-4 py-2 rounded-full">
        Scroll to explore →
      </div>
    </section>
  );
};

export default HeroSection;

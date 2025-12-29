const Hireme = () => {
  const reasons = [
    {
      icon: '🎨',
      title: 'Premium Visual Craftsmanship',
      desc: 'Every pixel meticulously designed to deliver luxury brand experiences that command attention.'
    },
    {
      icon: '⚡',
      title: 'Lightning-Fast Turnarounds', 
      desc: '95% of projects delivered ahead of schedule without compromising quality.'
    },
    {
      icon: '📈',
      title: 'Proven ROI Results',
      desc: 'Clients see 3x engagement and 40%+ conversion uplift from my designs.'
    },
    {
      icon: '🌍',
      title: 'Mumbai Design Expertise',
      desc: 'Deep understanding of Indian market aesthetics with global appeal.'
    },
    {
      icon: '🏆',
      title: 'Behance Top 1%',
      desc: 'Recognized among elite designers worldwide for innovative concepts.'
    }
  ];

  const testimonials = [
    {
      quote: "Transformed our brand identity completely. Sales doubled in 3 months!",
      author: "Priya Sharma",
      role: "CEO - TechNova"
    },
    {
      quote: "Best designer I've worked with. Understood our vision instantly.",
      author: "Rahul Mehta", 
      role: "Creative Director"
    }
  ];

  return (
    <section className="relative px-8 md:px-16 lg:px-24 py-40 bg-gradient-to-b from-red-900/20 via-black to-gray-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 pl-2 p-5 border-l-8 border-red-600 bg-gradient-to-r from-red-600/50 to-transparent bg-clip-text text-transparent">
          Why Hire Me?
        </h2>
        <p className="text-xl opacity-90 mb-20 max-w-2xl leading-relaxed">
          5 compelling reasons designers and brands choose me for their next big project.
        </p>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {reasons.map((reason, idx) => (
            <div 
              key={idx} 
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-gray-900/50 via-gray-800/30 to-black/50 border border-gray-700/50 hover:border-red-600/50 hover:bg-red-500/5 transition-all duration-500 hover:scale-[1.02] hover:-rotate-1"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 via-transparent to-red-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl blur"></div>
              <div className="relative">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {reason.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-red-400 transition-colors duration-300">
                  {reason.title}
                </h3>
                <p className="opacity-80 leading-relaxed">{reason.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Row */}
        <div className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory">
          {testimonials.map((testimonial, idx) => (
            <div 
              key={idx}
              className="flex-none w-96 snap-center bg-gradient-to-b from-gray-900/70 to-black/50 rounded-3xl p-10 border border-gray-700/50 hover:border-red-600/50 hover:shadow-2xl hover:scale-105 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-red-600/5 to-red-400/5"></div>
              <div className="relative space-y-6">
                <div className="italic text-lg leading-relaxed opacity-90">
                  "{testimonial.quote}"
                </div>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-red-400 text-sm opacity-80">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-20 pt-12 border-t border-gray-800">
          <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
            Ready to elevate your brand?
          </h3>
          <button className="bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 px-12 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-red-500/25 transition-all duration-300 transform hover:-translate-y-1">
            Start Your Project Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hireme;

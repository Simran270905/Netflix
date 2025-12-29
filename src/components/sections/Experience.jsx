const experience = [
  {
    role: 'Senior Graphic Designer',
    company: 'PixelCraft Studio, Mumbai',
    duration: '2023 - Present',
    desc: 'Lead designer for 20+ premium client projects including brand identity, UI/UX, and motion graphics. Delivered 40% faster turnaround than industry average.',
    achievements: ['Managed 5-member design team', 'Increased client retention by 35%', 'Featured in Behance Top 100'],
    logo: 'https://via.placeholder.com/80x80/141414/E50914?text=PCS'
  },
  {
    role: 'Graphic Designer',
    company: 'Creative Hub Agency',
    duration: '2021 - 2023',
    desc: 'Created branding, social media visuals, and marketing collateral for 50+ clients across tech, fashion, and hospitality sectors.',
    achievements: ['Designed 200+ social media graphics', 'Boosted engagement by 60%', 'Awarded Best Young Designer 2022'],
    logo: 'https://via.placeholder.com/80x80/141414/E50914?text=CHA'
  },
  {
    role: 'Junior Designer & Intern',
    company: 'DesignVerse Studio',
    duration: '2019 - 2021',
    desc: 'Hands-on experience with Adobe Suite, Figma, and Blender. Contributed to 15 live projects including wedding invitations and app UI redesigns.',
    achievements: ['Mastered Framer Motion animations', 'Created Marathi cultural designs', 'Promoted within 6 months'],
    logo: 'https://via.placeholder.com/80x80/141414/E50914?text=DV'
  }
];

const ExperienceSection = () => {
  return (
    <section className="relative px-8 md:px-16 lg:px-24 py-20 bg-gradient-to-b from-black to-gray-900 min-h-screen">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-3">
        <div className="absolute top-40 left-20 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-red-400/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-[#E50914] via-red-500 to-red-600 bg-clip-text text-transparent drop-shadow-2xl mb-6">
            Professional Journey
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            5+ years crafting premium designs for global brands from Mumbai's creative hub.
          </p>
        </div>

        {/* Timeline Experiences */}
        <div className="space-y-16 max-w-5xl mx-auto">
          {experience.map((exp, idx) => (
            <div 
              key={idx}
              className={`flex flex-col lg:flex-row items-center gap-12 group ${
                idx % 2 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Company Card */}
              <div className="lg:w-2/5 group-hover:scale-105 transition-all duration-500">
                <div className="bg-gradient-to-br from-gray-900/50 to-black/30 backdrop-blur-xl rounded-3xl p-10 border border-gray-800/50 hover:border-red-500/30 hover:shadow-2xl hover:shadow-red-500/20 transition-all duration-500 relative overflow-hidden">
                  {/* Logo */}
                  <div className="flex items-center mb-8">
                    <img src={exp.logo} alt={exp.company} className="w-20 h-20 rounded-2xl mr-6 shadow-lg" />
                    <div>
                      <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                      <p className="text-[#E50914] font-semibold text-lg">{exp.duration}</p>
                    </div>
                  </div>

                  {/* Role */}
                  <h4 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-6">
                    {exp.role}
                  </h4>

                  {/* Description */}
                  <p className="text-lg text-gray-300 leading-relaxed mb-8 opacity-90">
                    {exp.desc}
                  </p>

                  {/* Achievements */}
                  <div className="space-y-3">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center space-x-4 p-4 bg-gray-800/50 rounded-xl group-hover:bg-red-500/10 transition-all">
                        <div className="w-2 h-2 bg-[#E50914] rounded-full flex-shrink-0"></div>
                        <span className="text-gray-200">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Visual Timeline Line */}
              <div className="hidden lg:block w-1 bg-gradient-to-b from-[#E50914] to-red-600 h-64 relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-[#E50914] rounded-full shadow-lg border-4 border-black"></div>
              </div>

              {/* Decorative Image Placeholder */}
              <div className="lg:w-3/5">
                <div className="w-full h-80 bg-gradient-to-br from-gray-800 to-black rounded-3xl relative overflow-hidden group-hover:scale-105 transition-all duration-500 shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-r from-[#E50914]/10 to-transparent"></div>
                  <div className="absolute top-8 left-8 text-6xl opacity-20 group-hover:opacity-40 transition-opacity">
                    🎨
                  </div>
                  <div className="absolute bottom-8 right-8 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">
                    💼
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid md:grid-cols-4 gap-8 mt-32 pt-20 border-t border-gray-800">
          {[
            { num: '50+', label: 'Projects Delivered' },
            { num: '5+', label: 'Years Experience' },
            { num: '35%', label: 'Faster Delivery' },
            { num: '20+', label: 'Happy Clients' }
          ].map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#E50914] to-red-500 bg-clip-text text-transparent mb-4 group-hover:scale-110 transition-all">
                {stat.num}
              </div>
              <p className="text-gray-400 text-sm uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

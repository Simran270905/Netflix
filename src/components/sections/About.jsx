const skills = [
  { name: 'Adobe Photoshop', level: 95 },
  { name: 'Illustrator', level: 92 },
  { name: 'Premiere Pro', level: 88 },
  { name: 'After Effects', level: 85 },
  
];

const AboutSection = () => {
  return (
    <section className="relative px-8 md:px-16 lg:px-24 py-24 py-12">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 pl-2 border-l-4 border-red-600">
        About the Designer
      </h2>
      <div className="text-lg max-w-3xl leading-relaxed mb-12">
        Passionate graphic designer from Mumbai with 5+ years experience in branding, UI/UX, and motion graphics. 
        Specialized in creating culturally inspired visuals that blend tradition with modern aesthetics. 
        Featured in Behance Top 100.
      </div>
      <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory">
        {skills.map((skill) => (
          <div key={skill.name} className="flex-none w-64 snap-center group">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-xl p-6 hover:scale-105 transition-all duration-300 border border-gray-700 hover:border-red-600/50">
              <h3 className="font-bold text-xl mb-2">{skill.name}</h3>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-red-600 to-red-400 h-2 rounded-full transition-all duration-500" 
                  style={{width: `${skill.level}%`}}
                ></div>
              </div>
              <p className="text-sm opacity-75 mt-2">{skill.level}% Proficiency</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AboutSection;

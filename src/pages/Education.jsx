const education = [
  { degree: 'B.Des in Graphic Design', school: 'Sir J.J. College of Art, Mumbai', years: '2019-2023' },
  { degree: 'Advanced UI/UX Diploma', school: 'Arena Animation', years: '2023' }
];

const EducationSection = () => {
  return (
    <section className="relative px-8 md:px-16 lg:px-24 py-30">
      <h2 className="text-3xl md:text-4xl font-bold mb-6 pl-2 border-l-4 border-red-600">
        Education
      </h2>
      <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
        {education.map((edu, idx) => (
          <div key={idx} className="bg-gray-900/50 rounded-xl p-8 hover:bg-red-600/10 transition-all duration-300 border border-gray-700 hover:border-red-600">
            <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
            <p className="text-red-400 font-semibold mb-2">{edu.school}</p>
            <p className="opacity-75">{edu.years}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EducationSection;

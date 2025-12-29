import Hero from "../components/sections/Hero";
import Projects from "../components/sections/Projects";
import AllProjectsModal from "../components/sections/AllProjectModal";

const Home = () => {
  return (
    <main className="bg-[#141414] text-white min-h-screen pt-24">
      {/* Hero Section */}
      <Hero />

      {/* Featured Projects */}
      <Projects />

      {/* Netflix-style modal */}
      <AllProjectsModal />
    </main>
  );
};

export default Home;

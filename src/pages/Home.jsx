import Navbar from "./../components/Navbar";
import Contact from "./../sections/Contact";
import Hobbies from "./../sections/Hobbies";
import Footer from "./../sections/Footer";
import Hero from "./../sections/Hero";
import Projects from "./../sections/Projects";
import Skills from "./../sections/Skills";

function App() {
  return (
    <div className="ambient-surface min-h-screen text-zinc-100">
      <Navbar />
      <main>
        <Hero />
        <Hobbies />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
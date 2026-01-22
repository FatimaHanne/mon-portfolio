import Navbar from "./components/Navbar";
import Acceuil from "./pages/Acceuil";
import About from "./pages/About";
import Experiences from "./pages/Experiences";
import Projects from "./pages/Projects";
import Footer from "./components/Footer";

// import Experience from "./pages/Experience";
// import Projects from "./pages/Projects";

function App() {
  return (
    <div className=" bg-[#EFF4F0]">
      <div className=" p-5 ">
        <Navbar />
        <Acceuil />
      </div>

      <About />

      <div className=" p-5 md:px-[15%]">
        <Experiences />
        <Projects />
      </div>
      <Footer />
    </div>
  );
}

export default App;

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";   
import Sidebar from "./components/Sidebar";

function App() {
    return (
        <div className="min-h-screen bg-[#0d0d0d]">
            <Navbar />
            <Sidebar />

            <main>
                <Home />
                <About />
                <Projects />
                <Skills />
                <Contact />
            </main>

            <Footer />
        </div>
    );
}

export default App;
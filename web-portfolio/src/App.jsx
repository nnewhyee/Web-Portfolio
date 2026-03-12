import Home from "./components/sections/Home.jsx";
import About from "./components/sections/About.jsx";
import Projects from "./components/sections/Projects.jsx";
import Experience from "./components/sections/Experience.jsx";
import Contact from "./components/sections/Contact.jsx";

function App() {
    return (
        <>
            <header className="site-header">
                <div className="header-inner">
                    <a className="site-logo" href="#home">
                        Yujin Kim's Portfolio
                    </a>
                    <nav className="site-nav" aria-label="Main navigation">
                        <a href="#about">About</a>
                        <a href="#projects">Highlights</a>
                        <a href="#experience">Experience</a>
                        <a href="#contact">Contact</a>
                    </nav>
                </div>
            </header>

            <div className="app-shell">
                <main className="site-main">
                    <Home />
                    <About />
                    <Projects />
                    <Experience />
                    <Contact />
                </main>
            </div>
        </>
    );
}

export default App;

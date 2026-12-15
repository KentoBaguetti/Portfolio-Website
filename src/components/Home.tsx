import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { LuMoon, LuSun } from 'react-icons/lu';
import Experience from './Experience';
import Projects from './Projects';
import Footer from './Footer';

function ThemeToggle() {
    const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');

    function toggleTheme() {
        const theme = dark ? 'light' : 'dark';
        document.documentElement.dataset.theme = theme;
        setDark(!dark);
        try {
            localStorage.setItem('portfolio-theme', theme);
        } catch { /* The current page still supports switching themes. */ }
    }

    return (
        <button className="theme icon-button" onClick={toggleTheme}
            aria-label={dark ? 'Use light theme' : 'Use dark theme'}>
            {dark ? <LuSun /> : <LuMoon />}
        </button>
    );
}

export default function Home() {
    return (
        <div className="page" id="top">
            <header className="masthead">
                <nav aria-label="Main">
                    <a href="#experience">Experience</a>
                    <a href="#projects">Projects</a>
                    <ThemeToggle />
                </nav>
            </header>
            <main>
                <section className="intro" aria-labelledby="name">
                    <h1 id="name">Hi, I’m Kentaro Barnes.</h1>
                    <p>I’m a third-year computer science student at the University of British Columbia. I like building backend systems and figuring out what happens when a lot of things run at once.</p>
                    <p>I’m joining <strong>Databricks</strong> this winter. Previously, I interned at <strong>Apple</strong> and <strong>Microsoft</strong>.</p>
                    <p className="availability">Open to summer 2027 internships</p>
                    <div className="contacts">
                        <a href="https://github.com/KentoBaguetti" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
                            <FaGithub aria-hidden />
                        </a>
                        <a href="https://www.linkedin.com/in/barneskentaro/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin aria-hidden />
                        </a>
                    </div>
                </section>
                <Experience />
                <Projects />
            </main>
            <Footer />
        </div>
    );
}

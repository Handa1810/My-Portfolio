import Header from './components/Header';
import Hero from './components/Hero';
import { About, Background, Contact, Experience, Projects, Research } from './components/Sections';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Background />
        <Contact />
      </main>
      <footer className="site-footer">
        <div className="wrap">© {new Date().getFullYear()} Yash Handa. Built with React and Vite.</div>
      </footer>
    </>
  );
}

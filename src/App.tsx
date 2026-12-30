import { useCallback, useState } from 'react';
import { About } from './components/About';
import { CaseStudyModal } from './components/CaseStudyModal';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { Portfolio } from './components/Portfolio';
import { Services } from './components/Services';
import type { ProjectItem } from './types/content';

export function App() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [prefilledSubject, setPrefilledSubject] = useState('');

  const handleSelectService = useCallback((serviceTitle: string) => {
    setPrefilledSubject(serviceTitle);
  }, []);

  const handleClearPrefill = useCallback(() => {
    setPrefilledSubject('');
  }, []);

  const handleDiscussProject = useCallback((projectTitle: string) => {
    setPrefilledSubject(projectTitle);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-[#090909] text-[#F5F1E8]">
      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Education />
        <Portfolio onOpenProject={setActiveProject} />
        <Services onSelectService={handleSelectService} />
        <Journey />
        <Contact prefilledSubject={prefilledSubject} onClearPrefill={handleClearPrefill} />
      </main>

      <Footer />

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onDiscuss={handleDiscussProject}
      />
    </div>
  );
}

export default App;

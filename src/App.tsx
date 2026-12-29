import { useCallback, useState } from 'react';
import { CastSection } from './components/CastSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NumbersSection } from './components/NumbersSection';
import { PrivateScreeningSection } from './components/PrivateScreeningSection';
import { ProudMomentsSection } from './components/ProudMomentsSection';
import { ServicesSection } from './components/ServicesSection';
import {
  AllProjectsModal,
  PassCaseStudyModal,
  PrivacyModal,
  ProjectModal,
  ShowreelModal,
} from './components/StudioModals';
import { TheArtistSection } from './components/TheArtistSection';
import {
  type BackstagePass,
  type BrandClient,
  type CastArtist,
} from './data/studioData';

export default function App() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<CastArtist | BrandClient | null>(null);
  const [selectedPass, setSelectedPass] = useState<BackstagePass | null>(null);
  const [preselectedWorkType, setPreselectedWorkType] = useState<string | undefined>(undefined);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleDiscussService = useCallback(
    (workTypeOption: string) => {
      setPreselectedWorkType(workTypeOption);
      scrollToContact();
    },
    [scrollToContact]
  );

  const handleClearPreselected = useCallback(() => {
    setPreselectedWorkType(undefined);
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      <Header />
      <HeroSection onOpenShowreel={() => setShowreelOpen(true)} />
      <NumbersSection />
      <CastSection
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenAllProjects={() => setArchiveOpen(true)}
      />
      <ServicesSection onDiscussService={handleDiscussService} />
      <ProudMomentsSection
        onSelectPass={(pass) => setSelectedPass(pass)}
        onViewAllCaseStudies={() => setArchiveOpen(true)}
      />
      <PrivateScreeningSection />
      <TheArtistSection />
      <ContactSection
        preselectedWorkType={preselectedWorkType}
        onClearPreselectedWorkType={handleClearPreselected}
      />
      <FooterSection onOpenPrivacy={() => setPrivacyOpen(true)} />

      {/* Modals */}
      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={scrollToContact}
      />
      <PassCaseStudyModal
        pass={selectedPass}
        onClose={() => setSelectedPass(null)}
        onInquire={scrollToContact}
      />
      <AllProjectsModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}

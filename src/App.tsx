/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ProgramsSection } from './components/ProgramsSection';
import { TrainersSection } from './components/TrainersSection';
import { MembershipSection } from './components/MembershipSection';
import { GallerySection } from './components/GallerySection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { InquirySection } from './components/InquirySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const SECTION_IDS = ['home', 'about', 'programs', 'trainers', 'membership', 'gallery', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedPlan, setSelectedPlan] = useState<string>('Pro Membership');
  const [selectedGoal, setSelectedGoal] = useState<string>('');

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPlan = (planName: string) => {
    setSelectedPlan(planName);
    scrollToId('inquiry');
  };

  const handleSelectProgramGoal = (goal: string) => {
    setSelectedGoal(goal);
    scrollToId('inquiry');
  };

  return (
    <div className="min-h-screen bg-[#111111] text-white">
      <Navbar activeSection={activeSection} onJoinClick={() => scrollToId('inquiry')} />

      <main>
        <Hero
          onExplorePrograms={() => scrollToId('programs')}
          onJoinClub={() => scrollToId('membership')}
        />
        <AboutSection />
        <ProgramsSection onSelectProgramGoal={handleSelectProgramGoal} />
        <TrainersSection />
        <MembershipSection onSelectPlan={handleSelectPlan} />
        <GallerySection />
        <WhyChooseSection />
        <InquirySection selectedPlan={selectedPlan} selectedGoal={selectedGoal} />
        <ContactSection />
      </main>

      <Footer onSelectPlan={handleSelectPlan} />
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { portfolioContent, type Project } from "@/content/portfolio-content";
import { useLocale } from "@/lib/locale-store";
import { AmbientBackground, ScrollProgress } from "@/components/layout/ambient";
import { SiteHeader } from "@/components/layout/site-header";
import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { ServicesSection } from "@/components/sections/services-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { AboutSection } from "@/components/sections/about-section";
import { ProcessSection } from "@/components/sections/process-section";
import { ContactSection } from "@/components/sections/contact-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { PauseOffscreen } from "@/components/layout/pause-offscreen";
import { ShowReel } from "@/components/sections/show-reel";
import { ScrollRibbon } from "@/components/effects/scroll-ribbon";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";

export default function Home() {
  const locale = useLocale();
  const dictionary = portfolioContent[locale];
  const [contactSubject, setContactSubject] = useState("");
  const [prefillKey, setPrefillKey] = useState(0);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  // "Quero um projeto assim": preenche o assunto e leva até o contato.
  const handleSimilar = useCallback(
    (project: Project) => {
      setContactSubject(dictionary.contact.similarSubject.replace("{project}", project.title));
      setPrefillKey((key) => key + 1);
      // Espera o modal fechar (e liberar a rolagem) antes de rolar.
      window.setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 320);
    },
    [dictionary],
  );

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <PauseOffscreen />
      <ScrollProgress />
      <AmbientBackground />
      <SiteHeader dictionary={dictionary} locale={locale} />

      <main className="relative isolate overflow-x-clip">
        <ScrollRibbon />
        <Hero dictionary={dictionary} />
        <ShowReel dictionary={dictionary} />
        <TechMarquee label={dictionary.marqueeLabel} />
        <ServicesSection dictionary={dictionary} />
        <ProjectsSection dictionary={dictionary} onSimilar={handleSimilar} />
        <AboutSection dictionary={dictionary} />
        <ProcessSection dictionary={dictionary} />
        <ContactSection
          dictionary={dictionary}
          subject={contactSubject}
          onSubjectChange={setContactSubject}
          prefillKey={prefillKey}
        />
      </main>

      <SiteFooter dictionary={dictionary} />
      <WhatsappFab label={dictionary.hero.ctaSecondary} />
    </MotionConfig>
  );
}

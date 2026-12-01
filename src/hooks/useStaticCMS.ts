import { useState } from 'react';
import { siteContent, type SiteContent } from '../content';

// Drafts only live in this page. The downloaded JSON is the durable copy.
export function useStaticCMS() {
  const [content, setContent] = useState<SiteContent>(() => structuredClone(siteContent));

  function update<K extends keyof SiteContent>(key: K, value: SiteContent[K]) {
    setContent(current => ({ ...current, [key]: value }));
  }

  return {
    ...content,
    handleUpdateHero: (value: SiteContent['heroContent']) => update('heroContent', value),
    handleUpdateProjects: (value: SiteContent['projectsContent']) => update('projectsContent', value),
    handleUpdateServices: (value: SiteContent['servicesContent']) => update('servicesContent', value),
    handleUpdateExperiences: (value: SiteContent['experiencesContent']) => update('experiencesContent', value),
    handleUpdateFaqs: (value: SiteContent['faqsContent']) => update('faqsContent', value),
    handleUpdateAbout: (value: SiteContent['aboutContent']) => update('aboutContent', value),
    handleUpdateContact: (value: SiteContent['contactContent']) => update('contactContent', value),
    handleUpdateVisibility: (value: SiteContent['sectionVisibility']) => update('sectionVisibility', value),
    handleUpdateSocialLinks: (value: SiteContent['socialLinks']) => update('socialLinks', value),
    handleUpdateSiteConfig: (value: SiteContent['siteConfig']) => update('siteConfig', value),
  };
}

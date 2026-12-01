import content from './site.json';
import type {
  HeroContent, Project, Service, ExperienceItem, FAQItem,
  AboutContent, ContactContent, SectionVisibility, SocialLink, SiteConfig,
} from '../types';

export interface SiteContent {
  heroContent: HeroContent;
  projectsContent: Project[];
  servicesContent: Service[];
  experiencesContent: ExperienceItem[];
  faqsContent: FAQItem[];
  aboutContent: AboutContent;
  contactContent: ContactContent;
  sectionVisibility: SectionVisibility;
  socialLinks: SocialLink[];
  siteConfig: SiteConfig;
}

// Production content is bundled at build time; no database or API keys are required.
export const siteContent: SiteContent = content;

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { 
  HeroContent, Project, Service, ExperienceItem, FAQItem, 
  AboutContent, ContactContent, SectionVisibility, SocialLink, SiteConfig 
} from '../types';
import { 
  PROJECTS as DEFAULT_PROJECTS, 
  SERVICES as DEFAULT_SERVICES, 
  EXPERIENCES as DEFAULT_EXPERIENCES, 
  FAQS as DEFAULT_FAQS,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_SITE_CONFIG
} from '../data';

const DEFAULT_HERO_CONTENT: HeroContent = {
  topLabel: "00 // SWISS DESIGN STUDIO ZURICH",
  headline: "Freelance web and product designer with 12 years of experience.",
  companyName: "Linear",
  freelanceMonth: "June",
  bannerText: "Designing full-time @**Linear**. Accepting freelance opportunities for **June**."
};

const DEFAULT_ABOUT_CONTENT: AboutContent = {
  title: "About Alex",
  subtitle: "05 // BIO & CREATIVE ORIGIN",
  imageUrl: "https://picsum.photos/seed/alex-designer/800/1000?grayscale=1",
  bioPara: "I'm Alex Reyes, a 32-year-old web designer based in Zurich. My career has taken me across Europe and beyond, shaping my design philosophy along the way. I blend European precision with minimalist sensibility, working remotely for international clients.",
  philosophyLabel: "Core Philosophy:",
  philosophyText: "Stripping away the decorative fluff. In my studio, whitespace behaves with strict architectural purpose. Beautiful layouts speak louder than animations, and every single pixel aligns back to a modular division.",
  xLink: "https://x.com",
  xLinkLabel: "Find me on X"
};

const DEFAULT_CONTACT_CONTENT: ContactContent = {
  label: "06 // INITIATE DIALOGUE",
  heading: "Available for freelance projects, now booking for June.",
  subtext: "If you'd like to chat about a potential collaboration, please get in touch. Let's carve out something beautiful.",
  email: "hello@alexreyes.com",
  emailLabel: "hello@alexreyes.com"
};

const DEFAULT_VISIBILITY: SectionVisibility = {
  work: true,
  services: true,
  experience: true,
  faq: true,
  about: true,
  contact: true
};

export function useSupabaseCMS() {
  const [loading, setLoading] = useState(true);

  const [heroContent, setHeroContent] = useState<HeroContent>(DEFAULT_HERO_CONTENT);
  const [projectsContent, setProjectsContent] = useState<Project[]>(DEFAULT_PROJECTS);
  const [servicesContent, setServicesContent] = useState<Service[]>(DEFAULT_SERVICES);
  const [experiencesContent, setExperiencesContent] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);
  const [faqsContent, setFaqsContent] = useState<FAQItem[]>(DEFAULT_FAQS);
  const [aboutContent, setAboutContent] = useState<AboutContent>(DEFAULT_ABOUT_CONTENT);
  const [contactContent, setContactContent] = useState<ContactContent>(DEFAULT_CONTACT_CONTENT);
  const [sectionVisibility, setSectionVisibility] = useState<SectionVisibility>(DEFAULT_VISIBILITY);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(DEFAULT_SOCIAL_LINKS);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [
        { data: hero, error: heroErr },
        { data: projects, error: projectsErr },
        { data: services, error: servicesErr },
        { data: experiences, error: experiencesErr },
        { data: faqs, error: faqsErr },
        { data: about, error: aboutErr },
        { data: contact, error: contactErr },
        { data: visibility, error: visibilityErr },
        { data: social, error: socialErr },
        { data: config, error: configErr }
      ] = await Promise.all([
        supabase.from('hero_content').select('*').single(),
        supabase.from('projects').select('*').order('created_at', { ascending: true }),
        supabase.from('services').select('*').order('created_at', { ascending: true }),
        supabase.from('experiences').select('*').order('created_at', { ascending: true }),
        supabase.from('faqs').select('*').order('created_at', { ascending: true }),
        supabase.from('about_content').select('*').single(),
        supabase.from('contact_content').select('*').single(),
        supabase.from('section_visibility').select('*').single(),
        supabase.from('social_links').select('*').order('created_at', { ascending: true }),
        supabase.from('site_config').select('*').single()
      ]);

      if (heroErr && heroErr.code !== 'PGRST116') {
        console.error("Supabase CMS hero_content fetch error:", heroErr.message);
      }
      if (hero) setHeroContent(hero);

      if (projectsErr) {
        console.error("Supabase CMS projects fetch error:", projectsErr.message, projectsErr.details);
      }
      if (projects && projects.length > 0) setProjectsContent(projects);

      if (servicesErr) {
        console.error("Supabase CMS services fetch error:", servicesErr.message);
      }
      if (services && services.length > 0) setServicesContent(services);

      if (experiencesErr) {
        console.error("Supabase CMS experiences fetch error:", experiencesErr.message);
      }
      if (experiences && experiences.length > 0) setExperiencesContent(experiences);

      if (faqsErr) {
        console.error("Supabase CMS faqs fetch error:", faqsErr.message);
      }
      if (faqs && faqs.length > 0) setFaqsContent(faqs);

      if (aboutErr && aboutErr.code !== 'PGRST116') {
        console.error("Supabase CMS about_content fetch error:", aboutErr.message);
      }
      if (about) setAboutContent(about);

      if (contactErr && contactErr.code !== 'PGRST116') {
        console.error("Supabase CMS contact_content fetch error:", contactErr.message);
      }
      if (contact) setContactContent(contact);

      if (visibilityErr && visibilityErr.code !== 'PGRST116') {
        console.error("Supabase CMS section_visibility fetch error:", visibilityErr.message);
      }
      if (visibility) setSectionVisibility(visibility);

      if (socialErr) {
        console.error("Supabase CMS social_links fetch error:", socialErr.message);
      }
      if (social && social.length > 0) setSocialLinks(social);

      if (configErr && configErr.code !== 'PGRST116') {
        console.error("Supabase CMS site_config fetch error:", configErr.message);
      }
      if (config) setSiteConfig(config);

    } catch (error) {
      console.error("Unhandled error fetching data from Supabase:", error);
    } finally {
      setLoading(false);
    }
  };

  // Handlers for saving
  const handleUpdateHero = async (updated: HeroContent) => {
    setHeroContent(updated);
    const { error } = await supabase.from('hero_content').upsert({ id: 1, ...updated });
    if (error) console.error("Error saving hero:", error);
  };

  const handleUpdateProjects = async (updated: Project[]) => {
    setProjectsContent(updated);
    for (let i = 0; i < updated.length; i++) {
      const p = updated[i];
      const projectToSave = {
        id: p.id,
        title: p.title,
        category: p.category,
        year: p.year,
        image: p.image,
        description: p.description,
        story: p.story,
        demoUrl: p.demoUrl,
        location: p.location,
        role: p.role,
        originalColor: p.originalColor,
        gallery: p.gallery,
        tags: p.tags,
        isVisible: p.isVisible,
        created_at: new Date(Date.now() + i).toISOString() 
      };
      const { error } = await supabase.from('projects').upsert(projectToSave);
      if (error) console.error("Error upserting project:", error);
    }
    const { data: existing } = await supabase.from('projects').select('id');
    if (existing) {
      const updatedIds = updated.map(p => p.id);
      const toDelete = existing.map(e => e.id).filter(id => !updatedIds.includes(id));
      for (const id of toDelete) {
        await supabase.from('projects').delete().eq('id', id);
      }
    }
  };

  const handleUpdateServices = async (updated: Service[]) => {
    setServicesContent(updated);
    for (let i = 0; i < updated.length; i++) {
      const { error } = await supabase.from('services').upsert({ 
        ...updated[i], 
        created_at: new Date(Date.now() + i).toISOString() 
      });
      if (error) console.error("Error upserting service:", error);
    }
    const { data: existing } = await supabase.from('services').select('id');
    if (existing) {
      const updatedIds = updated.map(p => p.id);
      const toDelete = existing.map(e => e.id).filter(id => !updatedIds.includes(id));
      for (const id of toDelete) {
        await supabase.from('services').delete().eq('id', id);
      }
    }
  };

  const handleUpdateExperiences = async (updated: ExperienceItem[]) => {
    setExperiencesContent(updated);
    for (let i = 0; i < updated.length; i++) {
      const { error } = await supabase.from('experiences').upsert({ 
        ...updated[i], 
        created_at: new Date(Date.now() + i).toISOString() 
      });
      if (error) console.error("Error upserting experience:", error);
    }
    const { data: existing } = await supabase.from('experiences').select('id');
    if (existing) {
      const updatedIds = updated.map(p => p.id);
      const toDelete = existing.map(e => e.id).filter(id => !updatedIds.includes(id));
      for (const id of toDelete) {
        await supabase.from('experiences').delete().eq('id', id);
      }
    }
  };

  const handleUpdateFaqs = async (updated: FAQItem[]) => {
    setFaqsContent(updated);
    for (let i = 0; i < updated.length; i++) {
      const { error } = await supabase.from('faqs').upsert({ 
        ...updated[i], 
        created_at: new Date(Date.now() + i).toISOString() 
      });
      if (error) console.error("Error upserting faq:", error);
    }
    const { data: existing } = await supabase.from('faqs').select('id');
    if (existing) {
      const updatedIds = updated.map(p => p.id);
      const toDelete = existing.map(e => e.id).filter(id => !updatedIds.includes(id));
      for (const id of toDelete) {
        await supabase.from('faqs').delete().eq('id', id);
      }
    }
  };

  const handleUpdateAbout = async (updated: AboutContent) => {
    setAboutContent(updated);
    const { error } = await supabase.from('about_content').upsert({ id: 1, ...updated });
    if (error) console.error("Error saving about:", error);
  };

  const handleUpdateContact = async (updated: ContactContent) => {
    setContactContent(updated);
    const { error } = await supabase.from('contact_content').upsert({ id: 1, ...updated });
    if (error) console.error("Error saving contact:", error);
  };

  const handleUpdateVisibility = async (updated: SectionVisibility) => {
    setSectionVisibility(updated);
    const { error } = await supabase.from('section_visibility').upsert({ id: 1, ...updated });
    if (error) console.error("Error saving visibility:", error);
  };

  const handleUpdateSocialLinks = async (updated: SocialLink[]) => {
    setSocialLinks(updated);
    await supabase.from('social_links').delete().neq('id', '0');
    const toInsert = updated.map((s, idx) => ({ ...s, created_at: new Date(Date.now() + idx).toISOString() }));
    const { error } = await supabase.from('social_links').insert(toInsert);
    if (error) console.error("Error saving social links:", error);
  };

  const handleUpdateSiteConfig = async (updated: SiteConfig) => {
    setSiteConfig(updated);
    const { error } = await supabase.from('site_config').upsert({ id: 1, ...updated });
    if (error) console.error("Error saving site config:", error);
  };

  return {
    loading,
    heroContent,
    projectsContent,
    servicesContent,
    experiencesContent,
    faqsContent,
    aboutContent,
    contactContent,
    sectionVisibility,
    socialLinks,
    siteConfig,
    handleUpdateHero,
    handleUpdateProjects,
    handleUpdateServices,
    handleUpdateExperiences,
    handleUpdateFaqs,
    handleUpdateAbout,
    handleUpdateContact,
    handleUpdateVisibility,
    handleUpdateSocialLinks,
    handleUpdateSiteConfig,
  };
}

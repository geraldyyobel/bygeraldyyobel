import { useEffect, useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import CaseStudies from "./components/CaseStudies";
import Services from "./components/Services";
import Experience from "./components/Experience";
import FAQ from "./components/FAQ";
import About from "./components/About";
import ContactBanner from "./components/ContactBanner";
import Footer from "./components/Footer";
import ProjectDetail from "./components/ProjectDetail";
import AllProjects from "./components/AllProjects";
import { siteContent } from "./content";

export default function App() {
  // Check custom project detail state on initialization
  const [activeProjectDetailId, setActiveProjectDetailId] = useState<string | null>(() => {
    const hash = window.location.hash;
    if (hash.startsWith("#project/")) {
      return hash.substring("#project/".length);
    }
    return null;
  });

  // Check if we are initially on the whole index listing page
  const [isProjectsListPage, setIsProjectsListPage] = useState<boolean>(() => {
    return window.location.hash === "#projects";
  });

  const {
    heroContent, projectsContent, servicesContent, experiencesContent,
    faqsContent, aboutContent, contactContent, sectionVisibility, socialLinks, siteConfig,
  } = siteContent;

  // Effect to update favicon
  useEffect(() => {
    if (siteConfig.faviconUrl) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      link.href = siteConfig.faviconUrl;
    }
  }, [siteConfig.faviconUrl]);

  // Sync state with URL hash updates dynamically
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      
      const isProjectDetail = hash.startsWith("#project/");
      const isProjectsList = hash === "#projects";
      
      if (isProjectDetail) {
        const id = hash.substring("#project/".length);
        setActiveProjectDetailId(id);
        setIsProjectsListPage(false);
        window.scrollTo(0, 0);
      } else if (isProjectsList) {
        setActiveProjectDetailId(null);
        setIsProjectsListPage(true);
        window.scrollTo(0, 0);
      } else {
        const oldProjectDetail = activeProjectDetailId;
        const oldProjectsList = isProjectsListPage;

        setActiveProjectDetailId(null);
        setIsProjectsListPage(false);

        const targetId = hash.startsWith("#") ? hash.substring(1) : "";
        if (targetId && ["work", "services", "experience", "faq", "about", "contact"].includes(targetId)) {
          const delay = (oldProjectDetail || oldProjectsList) ? 150 : 0;
          setTimeout(() => {
            const element = document.getElementById(targetId);
            if (element) {
              element.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, delay);
        } else if (!hash) {
          window.scrollTo(0, 0);
        }
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [activeProjectDetailId, isProjectsListPage]);

  // Force scroll to top or target section on page reload/mount
  useEffect(() => {
    if (window.history && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    
    const hash = window.location.hash;
    const targetId = hash.startsWith("#") ? hash.substring(1) : "";
    if (targetId && ["work", "services", "experience", "faq", "about", "contact"].includes(targetId)) {
      setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  // Find active project if we are viewing detail
  const activeProject = activeProjectDetailId 
    ? projectsContent.find((p) => p.id === activeProjectDetailId) 
    : null;

  return (
    <div className="font-sans antialiased text-[#0A0A0A] bg-[#FFFFFF] min-h-screen selection:bg-neutral-900 selection:text-white">
      {/* 1. Navigation Header */}
      <Navigation 
        visibility={sectionVisibility} 
        brandName={aboutContent.title.replace(/^About /i, "")}
        contactEmail={contactContent.email}
      />

      {/* Main Container */}
      <main className="w-full">
        {activeProject ? (
          <ProjectDetail 
            project={activeProject} 
            onBack={() => {
              window.location.hash = isProjectsListPage ? "#projects" : "";
            }}
            allProjects={projectsContent}
            onNavigateToProject={(id) => {
              window.location.hash = `#project/${id}`;
            }}
          />
        ) : isProjectsListPage ? (
          <AllProjects 
            projects={projectsContent}
            onBackToHome={() => {
              window.location.hash = "";
            }}
            onSelectProject={(id) => {
              window.location.hash = `#project/${id}`;
            }}
          />
        ) : (
          <>
            {/* 2. Hero Presentation with parameterizable Custom Content */}
            <Hero content={heroContent} />

            {/* 3. Case Studies Slider Grid */}
            {sectionVisibility.work && <CaseStudies projects={projectsContent} />}

            {/* 4. Service Capabilities */}
            {sectionVisibility.services && <Services services={servicesContent} />}

            {/* 5. Experience Timeline */}
            {sectionVisibility.experience && <Experience experiences={experiencesContent} />}

            {/* 6. FAQ Accordion Grid */}
            {sectionVisibility.faq && <FAQ faqs={faqsContent} />}

            {/* 7. Detailed Biography */}
            {sectionVisibility.about && <About content={aboutContent} />}

            {/* 8. Black CTA Banner */}
            {sectionVisibility.contact && <ContactBanner content={contactContent} />}
          </>
        )}
      </main>

      {/* 9. Site Footer Information */}
      <Footer socialLinks={socialLinks} />
    </div>
  );
}

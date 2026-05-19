import { useEffect, useState } from 'react';

export const useActiveSection = (sectionIds, options = { threshold: 0.25, rootMargin: "-10% 0px -40% 0px" }) => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const observers = [];
    
    const callback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(callback, options);

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [sectionIds, options]);

  return activeSection;
};

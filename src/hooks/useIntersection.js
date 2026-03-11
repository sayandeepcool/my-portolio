import { useEffect } from "react";

export const useIntersection = (selector, onEnter) => {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (onEnter) onEnter(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => {
      el.classList.add("fade-in");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [selector, onEnter]);
};
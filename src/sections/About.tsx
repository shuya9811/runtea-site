import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;

    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(content,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-archive-flow z-[80] bg-[#FAF9F7]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <span className="section-label block mb-2">ENTRY 06 — P.028</span>
          <h2 className="headline-archive">About This Archive</h2>
        </div>

        <div ref={contentRef} className="archive-card">
          {/* Archive Statement */}
          <div className="mb-8">
            <p className="body-archive mb-4">
              RÙNTEA is a tea brand rooted in Yunnan, China. We source, study, and share 
              tea with a focus on clarity and long-term thinking.
            </p>
            <p className="body-archive mb-4">
              This archive documents our ongoing research into flavour—how it forms, 
              how it changes, and how we can better understand it.
            </p>
            <p className="body-archive">
              It is not a marketing tool. It is a working notebook, made public. 
              Entries are updated as our understanding evolves.
            </p>
          </div>

          {/* Divider */}
          <div className="archive-divider" />

          {/* Contact */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <span className="caption-archive block mb-3 text-[#A8A29E]">CONTACT</span>
              <p className="body-archive-sm">
                For questions about tea, sourcing, or collaboration:
              </p>
              <a href="mailto:archive@runtea.com" className="archive-link mt-2 inline-block">
                archive@runtea.com
              </a>
            </div>

            <div>
              <span className="caption-archive block mb-3 text-[#A8A29E]">LOCATION</span>
              <p className="body-archive-sm">
                Yunnan, China<br />
                Studio & Cupping Room
              </p>
            </div>
          </div>

          {/* Footer Stamp */}
          <div className="mt-8 pt-6 border-t border-dotted border-[#E7E5E4] flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="stamp text-[8px]">ARCHIVE ACTIVE</span>
              <span className="caption-archive">Updated: 14 MAR 2026</span>
            </div>
            <span className="caption-archive text-[#A8A29E]">© RÙNTEA</span>
          </div>
        </div>

        {/* Closing Note */}
        <div className="mt-12 text-center">
          <p className="handwritten text-lg text-[#78716C]">
            "Brew slowly. Record honestly."
          </p>
        </div>
      </div>
    </section>
  );
}

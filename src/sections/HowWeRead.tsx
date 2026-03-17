import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HowWeRead() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;

    if (!section || !card) return;

    const ctx = gsap.context(() => {
      // Card entrance animation
      gsap.fromTo(card,
        { y: 60, opacity: 0 },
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
      className="section-archive-flow z-30"
    >
      <div className="max-w-4xl mx-auto">
        {/* Archive Card */}
        <div ref={cardRef} className="archive-card">
          {/* Card Header */}
          <div className="flex items-start justify-between mb-8">
            <div>
              <span className="section-label block mb-2">ENTRY 01 — P.003</span>
              <h2 className="headline-archive">How We Read Flavour</h2>
            </div>
            <span className="stamp text-[9px]">METHOD</span>
          </div>

          {/* Card Content */}
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="body-archive mb-4">
                Flavour is not a single sensation but a composite experience. 
                To understand it, we break tea down into measurable components.
              </p>
              <p className="body-archive">
                Our approach combines sensory analysis with chemical profiling, 
                recording both subjective impressions and objective data.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border-l-2 border-[#D6D3CD] pl-4">
                <span className="caption-archive block mb-1">01 — INGREDIENTS</span>
                <p className="body-archive-sm">Source, variety, harvest date, processing method</p>
              </div>
              <div className="border-l-2 border-[#D6D3CD] pl-4">
                <span className="caption-archive block mb-1">02 — COMPOUNDS</span>
                <p className="body-archive-sm">Polyphenols, theanine, caffeine, aromatic volatiles</p>
              </div>
              <div className="border-l-2 border-[#D6D3CD] pl-4">
                <span className="caption-archive block mb-1">03 — EXTRACTION</span>
                <p className="body-archive-sm">Temperature, time, water chemistry, vessel material</p>
              </div>
              <div className="border-l-2 border-[#D6D3CD] pl-4">
                <span className="caption-archive block mb-1">04 — MOUTHFEEL</span>
                <p className="body-archive-sm">Body, astringency, texture, finish length</p>
              </div>
            </div>
          </div>

          {/* Card Footer */}
          <div className="mt-8 pt-6 border-t border-dotted border-[#D6D3CD] flex justify-between items-center">
            <span className="caption-archive">Recorded: 12 FEB 2026</span>
            <a href="#studies" className="archive-link">See flavour studies →</a>
          </div>
        </div>
      </div>
    </section>
  );
}

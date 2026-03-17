import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const notes = [
  {
    date: '05 MAR 2026',
    content: 'Noticed that teas stored in clay vessels develop a softer profile over time. The porous material seems to allow micro-oxidation.',
    tags: ['STORAGE']
  },
  {
    date: '01 MAR 2026',
    content: 'Water hardness significantly affects extraction. Soft water (30-50 ppm) yields brighter, more defined flavours.',
    tags: ['WATER', 'EXTRACTION']
  },
  {
    date: '24 FEB 2026',
    content: 'The same leaf, brewed at 85°C vs 95°C — completely different characters. Lower temp preserves sweetness; higher temp extracts body.',
    tags: ['TEMPERATURE']
  },
  {
    date: '18 FEB 2026',
    content: 'Mouthfeel is underrated in tea evaluation. A tea can taste correct but feel wrong. Texture is part of the experience.',
    tags: ['MOUTHFEEL']
  },
  {
    date: '10 FEB 2026',
    content: 'Visited a garden in Menghai. The farmer explained how leaf maturity affects caffeine — buds highest, mature leaves lowest.',
    tags: ['FIELD', 'HARVEST']
  }
];

export default function WorkingNotes() {
  const sectionRef = useRef<HTMLElement>(null);
  const notesRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const noteCards = notesRef.current.filter(Boolean);

    if (!section || noteCards.length === 0) return;

    const ctx = gsap.context(() => {
      noteCards.forEach((card, index) => {
        gsap.fromTo(card,
          { x: index % 2 === 0 ? -30 : 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 60%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-archive-flow z-[70]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <span className="section-label block mb-2">ENTRY 05 — P.024</span>
          <h2 className="headline-archive">Working Notes</h2>
          <p className="body-archive mt-4">
            Fragmented observations from daily practice. Unedited, incomplete, honest.
          </p>
        </div>

        {/* Notes Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-[60px] top-0 bottom-0 w-px bg-[#D6D3CD] hidden md:block" />

          <div className="space-y-6">
            {notes.map((note, index) => (
              <div 
                key={note.date}
                ref={el => { notesRef.current[index] = el; }}
                className="relative flex gap-6 md:gap-8"
              >
                {/* Date */}
                <div className="w-[80px] flex-shrink-0 text-right">
                  <span className="caption-archive text-[#A8A29E]">{note.date}</span>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex flex-shrink-0 w-2 h-2 rounded-full bg-[#9A6B3F] mt-2 relative z-10" />

                {/* Note Card */}
                <div className="flex-1 archive-card py-5">
                  <p className="body-archive mb-3">
                    {note.content}
                  </p>
                  <div className="flex gap-2">
                    {note.tags.map(tag => (
                      <span key={tag} className="archive-tag text-[8px]">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* More Notes Indicator */}
        <div className="mt-8 text-center">
          <span className="caption-archive text-[#A8A29E]">— 42 more entries —</span>
        </div>
      </div>
    </section>
  );
}

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const studies = [
  {
    id: 'FS-26-001',
    name: 'Spring Buds, Lincang',
    date: '08 MAR 2026',
    notes: 'First flush. Bright, vegetal, with a long sweet finish.',
    tags: ['GREEN', 'FIRST FLUSH'],
    status: 'COMPLETE'
  },
  {
    id: 'FS-26-002',
    name: 'Aged Raw Puer, 2018',
    date: '28 FEB 2026',
    notes: 'Five years of natural fermentation. Earthy, smooth, camphor notes emerging.',
    tags: ['PUER', 'AGED'],
    status: 'COMPLETE'
  },
  {
    id: 'FS-26-003',
    name: 'Wild Tree Red, Fengqing',
    date: '15 FEB 2026',
    notes: 'Old-growth material. Honey sweetness, mineral backbone.',
    tags: ['BLACK', 'OLD TREE'],
    status: 'COMPLETE'
  },
  {
    id: 'FS-26-004',
    name: 'White Tea, Silver Needle',
    date: '01 FEB 2026',
    notes: 'Minimal processing. Delicate, floral, melon notes.',
    tags: ['WHITE', 'MINIMAL'],
    status: 'PRELIMINARY*'
  }
];

export default function FlavourStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || cards.length === 0) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        gsap.fromTo(card,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            delay: index * 0.1,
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
      className="section-archive-flow z-50"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex items-baseline justify-between mb-12">
          <div>
            <span className="section-label block mb-2">ENTRY 03 — P.012</span>
            <h2 className="headline-archive">Flavour Studies</h2>
          </div>
          <span className="caption-archive">SPRING 2026</span>
        </div>

        {/* Studies Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {studies.map((study, index) => (
            <div 
              key={study.id}
              ref={el => { cardsRef.current[index] = el; }}
              className="archive-card group hover:border-[#9A6B3F] transition-colors cursor-pointer"
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-4">
                <span className="caption-archive text-[#A8A29E]">{study.id}</span>
                <span className={`text-[9px] tracking-wider ${study.status === 'PRELIMINARY*' ? 'text-[#9F5A5A]' : 'text-[#78716C]'}`}>
                  {study.status}
                </span>
              </div>

              {/* Study Name */}
              <h3 className="font-serif text-xl mb-2 text-[#1C1917] group-hover:text-[#9A6B3F] transition-colors">
                {study.name}
              </h3>

              {/* Notes */}
              <p className="body-archive-sm mb-4">
                {study.notes}
              </p>

              {/* Tags & Date */}
              <div className="flex items-center justify-between pt-4 border-t border-dotted border-[#E7E5E4]">
                <div className="flex gap-2">
                  {study.tags.map(tag => (
                    <span key={tag} className="archive-tag">{tag}</span>
                  ))}
                </div>
                <span className="caption-archive">{study.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Archive Note */}
        <div className="mt-8 text-center">
          <p className="caption-archive">
            * Preliminary entries are working observations, subject to revision.
          </p>
        </div>
      </div>
    </section>
  );
}

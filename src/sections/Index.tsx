import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const indexItems = [
  { num: '01', title: 'How We Read Flavour', page: '003' },
  { num: '02', title: 'The Yunnan Origin', page: '007' },
  { num: '03', title: 'Flavour Studies — Spring 2026', page: '012' },
  { num: '04', title: 'Ingredients & Compounds', page: '018' },
  { num: '05', title: 'Working Notes', page: '024' },
  { num: '06', title: 'About This Archive', page: '028' },
];

export default function Index() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const items = itemsRef.current.filter(Boolean);

    if (!section || items.length === 0) return;

    const ctx = gsap.context(() => {
      // Scroll-driven animation for index items
      items.forEach((item, index) => {
        gsap.fromTo(item,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            delay: index * 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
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
      className="section-archive-flow z-20 bg-[#FAF9F7]"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="flex items-baseline justify-between mb-12">
          <div>
            <span className="section-label block mb-2">INDEX</span>
            <h2 className="headline-archive">Contents</h2>
          </div>
          <span className="caption-archive">RÙNTEA — VOL. 01</span>
        </div>

        {/* Index List */}
        <div className="space-y-0">
          {indexItems.map((item, index) => (
            <div 
              key={item.num}
              ref={el => { itemsRef.current[index] = el; }}
              className="index-entry group cursor-pointer hover:bg-[#F2EFE9] transition-colors px-2 -mx-2"
            >
              <span className="index-num">{item.num}</span>
              <span className="index-title group-hover:text-[#9A6B3F] transition-colors">
                {item.title}
              </span>
              <span className="index-page">{item.page}</span>
            </div>
          ))}
        </div>

        {/* Archive Note */}
        <div className="mt-16 pt-8 border-t border-dotted border-[#D6D3CD]">
          <p className="caption-archive italic">
            This archive is continuously updated. Entries marked with * are preliminary observations.
          </p>
        </div>
      </div>
    </section>
  );
}

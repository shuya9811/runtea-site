import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const compounds = [
  {
    name: 'Catechins',
    type: 'Polyphenols',
    effect: 'Astringency, bitterness, antioxidant activity',
    notes: 'EGCG is the most abundant in fresh tea leaves.'
  },
  {
    name: 'L-Theanine',
    type: 'Amino Acid',
    effect: 'Umami, calm alertness, reduces bitterness',
    notes: 'Higher in shaded teas. Contributes to "smoothness".'
  },
  {
    name: 'Caffeine',
    type: 'Alkaloid',
    effect: 'Stimulation, bitterness',
    notes: 'Varies by varietal and processing. Younger leaves contain more.'
  },
  {
    name: 'Theaflavins',
    type: 'Polyphenols (oxidized)',
    effect: 'Brightness, briskness in black tea',
    notes: 'Formed during oxidation. Responsible for golden liquor.'
  },
  {
    name: 'Thearubigins',
    type: 'Polyphenols (oxidized)',
    effect: 'Body, colour, mouthfeel',
    notes: 'Larger molecules. Contribute to dark red/brown colour.'
  },
  {
    name: 'Linalool',
    type: 'Aromatic Volatile',
    effect: 'Floral aroma (lavender, citrus)',
    notes: 'More prevalent in high-elevation teas.'
  }
];

export default function Ingredients() {
  const sectionRef = useRef<HTMLElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const table = tableRef.current;

    if (!section || !table) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(table,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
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
      className="section-archive-flow z-[60] bg-[#FAF9F7]"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <span className="section-label block mb-2">ENTRY 04 — P.018</span>
          <h2 className="headline-archive mb-4">Ingredients & Compounds</h2>
          <p className="body-archive max-w-2xl">
            A reference index of the key chemical constituents found in tea, 
            and their contributions to flavour and sensation.
          </p>
        </div>

        {/* Reference Table */}
        <div ref={tableRef} className="archive-card overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 pb-3 border-b border-[#D6D3CD] caption-archive text-[#A8A29E]">
            <div className="col-span-3">COMPOUND</div>
            <div className="col-span-2">TYPE</div>
            <div className="col-span-4">EFFECT</div>
            <div className="col-span-3">NOTES</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-dotted divide-[#E7E5E4]">
            {compounds.map((compound) => (
              <div 
                key={compound.name}
                className="grid grid-cols-12 gap-4 py-4 group hover:bg-[#F2EFE9] transition-colors -mx-4 px-4"
              >
                <div className="col-span-3">
                  <span className="font-serif text-[#1C1917] text-base">{compound.name}</span>
                </div>
                <div className="col-span-2">
                  <span className="archive-tag">{compound.type}</span>
                </div>
                <div className="col-span-4">
                  <span className="body-archive-sm">{compound.effect}</span>
                </div>
                <div className="col-span-3">
                  <span className="caption-archive italic">{compound.notes}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Archive Note */}
        <div className="mt-8 flex items-center gap-4">
          <span className="stamp text-[8px]">REFERENCE</span>
          <p className="caption-archive">
            Data compiled from peer-reviewed literature and in-house analysis.
          </p>
        </div>
      </div>
    </section>
  );
}

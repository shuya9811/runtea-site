import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Origin() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const content = contentRef.current;

    if (!section || !image || !content) return;

    const ctx = gsap.context(() => {
      // Image parallax
      gsap.fromTo(image.querySelector('img'),
        { y: -20 },
        {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );

      // Content entrance
      gsap.fromTo(content,
        { x: 40, opacity: 0 },
        {
          x: 0,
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
      className="section-archive-flow z-40 bg-[#FAF9F7]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="mb-12">
          <span className="section-label block mb-2">ENTRY 02 — P.007</span>
          <h2 className="headline-archive">The Yunnan Origin</h2>
        </div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Image */}
          <div ref={imageRef} className="overflow-hidden border border-[#D6D3CD]">
            <img 
              src="/origin_field.jpg" 
              alt="Tea field in Yunnan"
              className="w-full h-[400px] object-cover"
            />
          </div>

          {/* Content Card */}
          <div ref={contentRef} className="archive-card">
            <div className="flex items-center gap-2 mb-4">
              <span className="archive-tag">LOCATION</span>
              <span className="archive-tag">HARVEST</span>
            </div>

            <p className="body-archive mb-4">
              Yunnan Province, southwestern China. The birthplace of tea, 
              where Camellia sinensis first grew wild in the ancient forests.
            </p>

            <p className="body-archive mb-6">
              We work with small gardens above 1,800 metres, where the air is thin, 
              the sun is strong, and the leaves grow slowly—developing complex flavours 
              over time.
            </p>

            {/* Specs */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between caption-archive border-b border-dotted border-[#E7E5E4] pb-1">
                <span>ELEVATION</span>
                <span className="text-[#1C1917]">1,800 — 2,200m</span>
              </div>
              <div className="flex justify-between caption-archive border-b border-dotted border-[#E7E5E4] pb-1">
                <span>VARIETAL</span>
                <span className="text-[#1C1917]">Camellia sinensis var. assamica</span>
              </div>
              <div className="flex justify-between caption-archive border-b border-dotted border-[#E7E5E4] pb-1">
                <span>HARVEST</span>
                <span className="text-[#1C1917]">Spring & Autumn</span>
              </div>
            </div>

            <p className="handwritten text-sm">
              "The older the tree, the deeper the root, the more complex the leaf."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

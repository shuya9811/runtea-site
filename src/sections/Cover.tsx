import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Cover() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const stamp = stampRef.current;

    if (!section || !content || !stamp) return;

    const ctx = gsap.context(() => {
      // Load animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });
      
      loadTl.fromTo(content,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1 }
      );
      
      loadTl.fromTo(stamp,
        { opacity: 0, scale: 1.2, rotation: -8 },
        { opacity: 1, scale: 1, rotation: -2, duration: 0.6 },
        0.4
      );

      // Scroll exit
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        }
      });

      scrollTl.fromTo(content,
        { y: 0, opacity: 1 },
        { y: -50, opacity: 0, ease: 'power2.in' },
        0.7
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="section-archive z-10 flex items-center justify-center"
    >
      {/* Coffee stain decoration */}
      <div className="coffee-stain top-[15%] right-[12%]" />
      <div className="coffee-stain bottom-[20%] left-[8%] w-[80px] h-[80px] opacity-50" />

      <div ref={contentRef} className="text-center max-w-2xl">
        {/* Archive Label */}
        <div className="section-label mb-8">
          FLAVOUR RESEARCH ARCHIVE — VOL. 01
        </div>

        {/* Main Title */}
        <h1 className="headline-archive-lg mb-6">
          RÙNTEA
        </h1>

        {/* Subtitle */}
        <p className="handwritten mb-12 text-lg">
          A working notebook on tea, flavour, and time
        </p>

        {/* Archive Stamp */}
        <div ref={stampRef} className="inline-block">
          <span className="stamp">
            EST. YUNNAN — 2024
          </span>
        </div>

        {/* Archive Meta */}
        <div className="mt-16 pt-8 border-t border-dotted border-[#D6D3CD]">
          <div className="flex justify-center gap-12 caption-archive">
            <div>
              <span className="block text-[#A8A29E] mb-1">ENTRIES</span>
              <span className="text-[#1C1917]">47</span>
            </div>
            <div>
              <span className="block text-[#A8A29E] mb-1">LAST UPDATED</span>
              <span className="text-[#1C1917]">14 MAR 2026</span>
            </div>
            <div>
              <span className="block text-[#A8A29E] mb-1">STATUS</span>
              <span className="text-[#1C1917]">ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

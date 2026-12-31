import { useEffect, useRef } from 'react';

const OUTLINE = 'M65 386C105 384 160 390 190 389C222 384 222 346 258 318C262 296 238 262 206 170C240 208 256 246 284 266C318 276 360 274 395 270C424 256 434 194 471 144C468 196 442 238 444 272C448 298 476 314 492 336C508 350 540 346 566 342C600 332 624 332 650 327C606 350 540 360 528 392C526 424 504 438 482 455C456 494 430 522 380 528C346 531 326 512 306 513C282 518 262 560 234 586L226 582C240 552 270 520 268 500C264 476 236 460 200 432C172 412 106 412 65 386Z';
const OPENING = 'M226 412C252 378 306 350 380 349C436 354 464 380 486 405C464 434 412 438 356 456C308 450 262 438 226 412Z';

/** El logotipo, con el iris suelto: sigue al cursor y parpadea de vez en cuando. */
export function Eye() {
  const svg = useRef<SVGSVGElement>(null);
  const iris = useRef<SVGGElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const look = (e: PointerEvent) => {
      const box = svg.current!.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width * 0.5);
      const dy = e.clientY - (box.top + box.height * 0.5);
      const far = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, far / (box.width * 0.6));
      iris.current!.style.transform = `translate(${(dx / far) * pull * 72}px, ${(dy / far) * pull * 20}px)`;
    };
    addEventListener('pointermove', look, { passive: true });
    return () => removeEventListener('pointermove', look);
  }, []);

  return (
    <svg ref={svg} className="eye" viewBox="60 138 596 454" aria-hidden="true">
      <clipPath id="opening"><path d={OPENING} /></clipPath>
      <path className="lid" d={OUTLINE} />
      <path className="white" d={OPENING} />
      <g clipPath="url(#opening)">
        <g ref={iris} className="iris">
          <circle className="lid" cx="354" cy="386" r="64" />
          <ellipse className="white" cx="330" cy="370" rx="9" ry="6" transform="rotate(-25 330 370)" />
        </g>
        <rect className="lid blink" x="210" y="340" width="290" height="124" />
      </g>
    </svg>
  );
}

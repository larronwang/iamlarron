import React, { useId, useRef, useState } from 'react';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';
import { DEFAULT_PORTFOLIO_ZOOM, deckScale } from '../interactionLayout';
import { useInteractiveViewport } from './useInteractiveViewport';
import ZoomControls from './ZoomControls';

interface Project3DDeckProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
  // Added featuredIds to interface to fix the reported TypeScript error in App.tsx
  featuredIds?: string[];
  className?: string;
}

const Project3DDeck: React.FC<Project3DDeckProps> = ({ 
  projects, 
  onProjectClick, 
  // Destructured featuredIds from props to match the caller's usage
  featuredIds = [],
  className = ""
}) => {
  const deckId = `deck-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const viewport = useInteractiveViewport(containerRef, DEFAULT_PORTFOLIO_ZOOM);
  const scale = deckScale(viewport.width, viewport.height) * viewport.zoom;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const seededRandom = (seed: number) => {
    const x = Math.sin(seed * 9999) * 10000;
    return x - Math.floor(x);
  };

  const hoveredProject = hoveredIndex !== null ? projects[hoveredIndex] : null;
  
  // Every cover in the deck uses the large album size
  const getActivePushDistance = () => (hoveredProject ? 420 : 0);

  const activePushDistance = getActivePushDistance() * scale;

  return (
    <div ref={containerRef} className={`w-full h-full min-h-0 ${className} flex flex-col`}>
      <div className="flex justify-end items-center gap-3 px-6 pb-2 shrink-0">
        <span className="hidden sm:inline text-[9px] font-mono text-gray-400 uppercase tracking-widest">Ctrl / ⌘ + scroll</span>
        <ZoomControls label="portfolio" {...viewport} />
      </div>
      <style>{`
        .${deckId}-container {
           perspective: 1500px;
           perspective-origin: 50% 50%;
        }

        .${deckId}-card {
          transform-style: preserve-3d;
          transform-origin: center bottom;
          transition: 
            transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), 
            margin 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
            width 0.6s ease,
            height 0.6s ease,
            z-index 0s;
          will-change: transform, margin-left;
        }

        /* Album body: front cover at z=0, depth extends backwards */
        .${deckId}-spine {
          position: absolute;
          left: 0;
          top: 0;
          transform-origin: left center;
          transform: rotateY(90deg);
          background-size: cover;
          background-position: left center;
          overflow: hidden;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .${deckId}-spine::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(0,0,0,0.78), rgba(0,0,0,0.6) 45%, rgba(0,0,0,0.82));
        }
        .${deckId}-spine::after {
          content: '';
          position: absolute;
          top: 0; bottom: 0; left: 0;
          width: 1px;
          background: rgba(255,255,255,0.35);
        }
        .${deckId}-spine span {
          position: relative;
          writing-mode: vertical-rl;
          color: rgba(255,255,255,0.9);
          font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
          text-transform: uppercase;
          letter-spacing: 0.18em;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-height: 88%;
        }
        .${deckId}-top {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          transform-origin: top center;
          transform: rotateX(-90deg);
          background: linear-gradient(to bottom, #f7f7f7, #cfcfcf);
          pointer-events: none;
        }
        .${deckId}-back {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          background: #1a1a1a;
          pointer-events: none;
        }
        .${deckId}-hinge {
          position: absolute;
          top: 0; bottom: 0; left: 0;
          width: 6.5%;
          background: linear-gradient(to right, rgba(255,255,255,0.55), rgba(255,255,255,0.08) 35%, rgba(0,0,0,0.18) 70%, rgba(255,255,255,0.4) 92%, rgba(0,0,0,0.25));
          mix-blend-mode: overlay;
          pointer-events: none;
        }
        .${deckId}-gloss {
          position: absolute;
          inset: 0;
          background: linear-gradient(118deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.08) 28%, rgba(255,255,255,0) 42%, rgba(255,255,255,0) 78%, rgba(255,255,255,0.12) 100%);
          pointer-events: none;
        }
        .${deckId}-disc {
          position: absolute;
          top: 4%;
          left: 4%;
          width: 92%;
          transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
          pointer-events: none;
        }
        .${deckId}-disc-face {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background:
            conic-gradient(from 30deg, rgba(255,255,255,0.10), rgba(255,255,255,0) 12%, rgba(255,255,255,0.08) 25%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.10) 55%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.08) 85%, rgba(255,255,255,0.10)),
            repeating-radial-gradient(circle, #111 0 1.5px, #1d1d1d 1.5px 3px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.35);
          position: relative;
          animation: ${deckId}-spin 6s linear infinite;
          animation-play-state: paused;
        }
        .${deckId}-card.active .${deckId}-disc-face { animation-play-state: running; }
        .${deckId}-disc-label {
          position: absolute;
          top: 33%; left: 33%;
          width: 34%; height: 34%;
          border-radius: 50%;
          background-size: cover;
          background-position: center;
          box-shadow: 0 0 0 2px rgba(0,0,0,0.6);
        }
        .${deckId}-disc-label::after {
          content: '';
          position: absolute;
          top: 50%; left: 50%;
          width: 9%; height: 9%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: #F5F5F7;
        }
        @keyframes ${deckId}-spin { to { transform: rotate(360deg); } }
        @media (prefers-reduced-motion: reduce) {
          .${deckId}-disc-face { animation: none; }
        }

        .${deckId}-shadow {
           position: absolute;
           bottom: 0;
           left: 5%;
           width: 90%;
           height: 20px;
           background: radial-gradient(ellipse at center, rgba(0,0,0,0.25) 0%, transparent 70%);
           filter: blur(8px);
           opacity: 0.4;
           transform: rotateX(90deg) translateY(10px);
           transition: all 0.6s;
           pointer-events: none;
        }

        .${deckId}-card.active .${deckId}-shadow {
           opacity: 0.15;
           transform: rotateX(90deg) translateY(40px) scale(1.2);
           filter: blur(15px);
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div aria-label="Project gallery" className={`${deckId}-container w-full flex-1 min-h-0 overflow-auto no-scrollbar flex`}>
        <div className="flex items-end px-6 sm:px-10 pb-4 pt-8 mx-auto min-h-full" style={{ transformStyle: 'preserve-3d' }}>
          {projects.map((project, index) => {
            const r1 = seededRandom(index * 7 + 1);
            const r2 = seededRandom(index * 3 + 2);
            const r3 = seededRandom(index * 11 + 3);
            
            const baseWidth = 440;
            const baseMargin = -320;

            const variance = 10;
            const width = (baseWidth + (r1 * variance * 2 - variance)) * scale;
            // Image is strictly square, but card container is taller to fit text below
            const imageHeight = width;
            // Album thickness, roughly a jewel case relative to its cover
            const depth = width * 0.085;
            const textHeight = 104;
            const totalHeight = imageHeight + textHeight;

            const baseRotY = 50 + (r2 * 5); 
            const baseRotX = (r3 * 4 - 2);
            const baseRotZ = (r1 * 2 - 1);

            const marginLeft = index === 0 ? 0 : baseMargin * scale;

            const isHovered = hoveredIndex === index;
            const isLeft = hoveredIndex !== null && index < hoveredIndex;
            const isRight = hoveredIndex !== null && index > hoveredIndex;

            let transformString = `rotateY(${baseRotY}deg) rotateX(${baseRotX}deg) rotateZ(${baseRotZ}deg)`;
            let zIndex = index + 10;
            let activeClass = '';

            if (hoveredIndex !== null) {
              if (isHovered) {
                transformString = `rotateY(0deg) rotateX(0deg) rotateZ(0deg) translateZ(${24 * scale}px)`;
                zIndex = 1000;
                activeClass = 'active';
              } else if (isLeft) {
                transformString = `translateX(-${activePushDistance}px) ` + transformString;
              } else if (isRight) {
                transformString = `translateX(${activePushDistance}px) ` + transformString;
              }
            }

            return (
              <div
                key={project.id}
                role="button"
                tabIndex={0}
                aria-label={`View ${project.title}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onProjectClick(project);
                  }
                }}
                onClick={() => onProjectClick(project)}
                className={`
                  ${deckId}-card ${activeClass}
                  relative flex-none
                  cursor-pointer group
                `}
                style={{ 
                   width: `${width}px`,
                   height: `${totalHeight}px`,
                   zIndex: zIndex,
                   marginLeft: `${marginLeft}px`,
                   transform: transformString,
                   outlineOffset: '6px',
                }}
              >
                {/* Shadow logic attached to the bottom of the square image, not the whole container */}
                <div className={`${deckId}-shadow`} style={{ bottom: `${textHeight}px` }}></div>
                {/* Album body: back, top edge and printed spine give the cover real depth */}
                <div className={`${deckId}-back`} style={{ height: `${imageHeight}px`, transform: `translateZ(-${depth}px)` }}></div>
                <div className={`${deckId}-top`} style={{ height: `${depth}px` }}></div>
                <div
                  className={`${deckId}-spine`}
                  style={{ width: `${depth}px`, height: `${imageHeight}px`, backgroundImage: `url(${project.imageUrl})` }}
                >
                  <span style={{ fontSize: `${Math.max(6, depth * 0.36)}px` }}>{project.title}</span>
                </div>

                {/* Record tucked inside the sleeve; slides out on hover */}
                <div
                  className={`${deckId}-disc`}
                  style={{ height: `${imageHeight * 0.92}px`, transform: `translateZ(-${depth * 0.5}px) translateX(${isHovered ? 40 : 0}%)` }}
                >
                  <div className={`${deckId}-disc-face`}>
                    <div className={`${deckId}-disc-label`} style={{ backgroundImage: `url(${project.imageUrl})` }}></div>
                  </div>
                </div>

                {/* 1. Square Image Surface */}
                <div
                  className="absolute top-0 left-0 w-full bg-white shadow-xl backface-hidden overflow-hidden border border-gray-100"
                  style={{ height: `${imageHeight}px`, transform: 'translateZ(0.5px)' }}
                >
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    draggable={false}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  
                  {/* Visual textures */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-20 pointer-events-none" />
                  <div className={`${deckId}-hinge`} />
                  <div className={`${deckId}-gloss`} />
                </div>

                {/* 2. Text Label Area (External - Below Image) */}
                <div 
                  className={`
                    absolute left-0 w-full flex flex-col justify-start pt-4 transition-all duration-500
                    ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                  `}
                  style={{ top: `${imageHeight}px`, height: `${textHeight}px` }}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="overflow-hidden">
                      <p className="font-mono text-blue-500 mb-1 uppercase tracking-[0.12em] line-clamp-2" style={{ fontSize: `${Math.max(7, 10 * scale)}px` }}>
                        {project.category}
                      </p>
                      <h4 className="text-black font-bold leading-tight tracking-tight line-clamp-2" style={{ fontSize: `${Math.max(11, 23 * scale)}px` }}>
                        {project.title}
                      </h4>
                      <p className="text-gray-400 mt-1 uppercase tracking-wide font-medium line-clamp-2" style={{ fontSize: `${Math.max(7, 10 * scale)}px` }}>
                        {project.year} — {project.role}
                      </p>
                    </div>
                    
                    <div className="flex-none mt-1 p-2 rounded-full bg-gray-50 border border-gray-100 group-hover:bg-black group-hover:text-white transition-all duration-300">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Project3DDeck;

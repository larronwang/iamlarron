import React, { useId, useRef, useState } from 'react';
import { Project } from '../types';
import { ArrowRight } from 'lucide-react';
import { DECK_ROW_BREAKPOINT, DEFAULT_PORTFOLIO_ZOOM, deckCard, deckFitScale, deckMargins, deckRowHeightCap } from '../interactionLayout';
import { useInteractiveViewport } from './useInteractiveViewport';
import ZoomControls from './ZoomControls';

interface Project3DDeckProps {
  projects: Project[];
  onProjectClick: (project: Project) => void;
  // Added featuredIds to interface to fix the reported TypeScript error in App.tsx
  featuredIds?: string[];
  className?: string;
  // Discipline groups: a small gap separates the covers of one group from the next
  groups?: { id: string; ids: string[] }[];
}

const Project3DDeck: React.FC<Project3DDeckProps> = ({ 
  projects, 
  onProjectClick, 
  // Destructured featuredIds from props to match the caller's usage
  featuredIds = [],
  className = "",
  groups = []
}) => {
  const deckId = `deck-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const viewport = useInteractiveViewport(containerRef, DEFAULT_PORTFOLIO_ZOOM);
  const groupOf = (id: string) => groups.findIndex(group => group.ids.includes(id));
  // Phones and portrait screens stack one row per discipline; landscape screens keep one continuous row
  const narrow = viewport.width > 0 && groups.length > 1
    && (viewport.width < DECK_ROW_BREAKPOINT || viewport.height >= viewport.width * 0.8);
  const allIndices = projects.map((_, index) => index);
  const rows: number[][] = narrow
    ? groups.map((_, g) => allIndices.filter(index => groupOf(projects[index].id) === g))
        .map((row, g, list) => g === list.length - 1 ? [...row, ...allIndices.filter(index => groupOf(projects[index].id) < 0)] : row)
        .filter(row => row.length > 0)
    : [allIndices];
  const rowStarts = rows.map(row => row.map((index, i) => i > 0 && groupOf(projects[index].id) !== groupOf(projects[row[i - 1]].id)));
  const marginOf = new Map<number, number>();
  rows.forEach((row, r) => deckMargins(rowStarts[r]).forEach((margin, i) => marginOf.set(row[i], margin)));
  // The default (100%) fits every album, first to last, inside the viewport
  const heightCap = narrow ? deckRowHeightCap(viewport.height, rows.length) : undefined;
  const fitScale = Math.min(...rowStarts.map(starts => deckFitScale(viewport.width, viewport.height, starts, 16, heightCap)));
  const scale = fitScale * viewport.zoom;
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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

        .${deckId}-spine {
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 1px;
          transform-origin: left;
          transform: rotateY(-90deg);
          background: rgba(0,0,0,0.08);
          pointer-events: none;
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
        <div className={narrow ? 'flex flex-col justify-center gap-5 w-full min-h-full py-4' : 'flex mx-auto min-h-full'} style={{ transformStyle: 'preserve-3d' }}>
        {rows.map((row, rowIndex) => (
        <div key={rowIndex} className={narrow ? 'flex items-end px-6 mx-auto' : 'flex items-end px-6 sm:px-10 pb-20 pt-8 mx-auto min-h-full'} style={{ transformStyle: 'preserve-3d' }}>
          {row.map(index => {
            const project = projects[index];
            const card = deckCard(index);
            const width = card.width * scale;
            // Image is strictly square, but card container is taller to fit text below
            const imageHeight = width;
            const textHeight = narrow ? 8 : 104;
            const totalHeight = imageHeight + textHeight;

            const baseRotY = card.rotY;
            const baseRotX = card.rotX;
            const baseRotZ = card.rotZ;

            const marginLeft = (marginOf.get(index) ?? 0) * scale;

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
                <div className={`${deckId}-spine`} style={{ height: `${imageHeight}px` }}></div>

                {/* 1. Square Image Surface */}
                <div 
                  className="absolute top-0 left-0 w-full bg-white shadow-xl backface-hidden overflow-hidden border border-gray-100"
                  style={{ height: `${imageHeight}px` }}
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
                </div>

                {/* 2. Text Label Area (External - Below Image) */}
                <div 
                  className={`
                    absolute left-0 w-full flex flex-col justify-start pt-4 transition-all duration-500
                    ${isHovered && !narrow ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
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
        ))}
        </div>
      </div>
    </div>
  );
};

export default Project3DDeck;

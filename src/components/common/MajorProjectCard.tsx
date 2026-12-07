import { Link } from 'react-router-dom';
import { useTilt } from './useTilt';
import { ArrowRight, ExternalLink, Monitor, Smartphone, Cpu, Layers } from 'lucide-react';
import { MajorProject, PlatformType } from '../../types';

interface MajorProjectCardProps {
  project: MajorProject;
  idx: number;
}

const getPlatformIcon = (platform: PlatformType) => {
  if (platform === 'web') return <Monitor className="w-3.5 h-3.5 text-brand-primary" />;
  if (platform === 'android' || platform === 'ios') return <Smartphone className="w-3.5 h-3.5 text-brand-primary" />;
  if (platform === 'backend') return <Cpu className="w-3.5 h-3.5 text-brand-primary" />;
  return <Layers className="w-3.5 h-3.5 text-brand-primary" />;
};

export const MajorProjectCard = ({ project, idx }: MajorProjectCardProps) => {
  const tilt = useTilt(4);
  const img = project.thumbnailImage.startsWith('http')
    ? project.thumbnailImage
    : `${import.meta.env.BASE_URL}${project.thumbnailImage.startsWith('/') ? project.thumbnailImage.slice(1) : project.thumbnailImage}`;

  return (
    <div {...tilt} className="pcard spotlight group h-full flex flex-col">
      <Link to={`/project/${project.slug}`} className="absolute inset-0 z-10 rounded-[inherit]" aria-label={`View details for ${project.name}`} />

      {/* Media */}
      <div className="p-2.5 pb-0">
        <div className="pcard-media relative h-56 rounded-[0.9rem] overflow-hidden border border-white/5">
          <img src={img} alt={project.name} referrerPolicy="no-referrer" loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.6deg] transition-transform duration-700 ease-out" />
          <span className="absolute top-3 left-3 z-20 font-mono text-[11px] font-bold tracking-widest text-white bg-[#ff6b1a] px-2 py-1 rounded-md">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <div className="absolute top-3 right-3 z-20 flex items-center gap-2 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full">
            {project.platforms.map((platform, pIdx) => (
              <span key={platform} className="text-[11px] font-semibold text-white capitalize flex items-center gap-1.5">
                {pIdx > 0 && <span className="w-1 h-1 rounded-full bg-white/25" />}
                {getPlatformIcon(platform)}{platform}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex-grow flex flex-col gap-4">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag, i) => (
            <span key={i} className="px-2 py-0.5 rounded text-[9px] font-bold text-white uppercase tracking-wider"
              style={{ background: tag.color.length > 1 ? `linear-gradient(135deg, ${tag.color.join(', ')})` : tag.color[0] }}>
              {tag.label}
            </span>
          ))}
        </div>

        <div className="space-y-2">
          <h3 className="text-2xl font-bold font-display text-white leading-tight">
            <span className="bg-gradient-to-r from-[#ff6b1a] to-[#ffb020] bg-[length:0%_2px] group-hover:bg-[length:100%_2px] bg-no-repeat bg-left-bottom transition-[background-size] duration-500 pb-0.5">
              {project.name}
            </span>
          </h3>
          <p className="text-sm text-text-muted leading-relaxed line-clamp-3">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map(tech => <span key={tech} className="chip">{tech}</span>)}
          {project.technologies.length > 4 && (
            <span className="chip !text-text-muted !bg-white/5 !border-white/5">+{project.technologies.length - 4}</span>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-sm font-semibold text-white/80 group-hover:text-[#ff6b1a] transition-colors">Specs &amp; Architecture</span>
          <div className="flex items-center gap-3 relative z-20">
            {project.source && (
              <a id={`proj-living-app-${project.id}`} href={project.source} target="_blank" referrerPolicy="no-referrer"
                className="text-text-muted hover:text-[#ff6b1a] text-xs font-semibold flex items-center gap-1.5 transition-colors">
                Source <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <Link
              to={`/project/${project.slug}`}
              aria-label={`View details for ${project.name}`}
              className="arrow-btn w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white"
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MajorProjectCard;

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTilt } from './useTilt';
import { ArrowRight, ExternalLink, Monitor, Smartphone, Cpu, Layers } from 'lucide-react';
import { MiniProject, PlatformType } from '../../types';

interface MiniProjectCardProps {
  project: MiniProject;
  idx: number;
}

const getPlatformIcon = (platform: PlatformType) => {
  if (platform === 'web') return <Monitor className="w-3.5 h-3.5 text-brand-primary" />;
  if (platform === 'android' || platform === 'ios') return <Smartphone className="w-3.5 h-3.5 text-brand-primary" />;
  if (platform === 'backend') return <Cpu className="w-3.5 h-3.5 text-brand-primary" />;
  return <Layers className="w-3.5 h-3.5 text-brand-primary" />;
};

const VideoPlayer = ({ src }: { src: string }) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-xs z-10">
          <div className="w-6 h-6 border-2 border-brand-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <video
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-contain"
        onLoadStart={() => setIsLoading(true)}
        onWaiting={() => setIsLoading(true)}
        onPlaying={() => setIsLoading(false)}
        onCanPlay={() => setIsLoading(false)}
        onLoadedData={() => setIsLoading(false)}
      />
    </div>
  );
};

export const MiniProjectCard = ({ project, idx }: MiniProjectCardProps) => {
  const tilt = useTilt(5);
  const videoUrl = project.thumbnail?.video;
  const imageUrl = project.thumbnail?.image;
  const hasThumbnail = !!videoUrl || !!imageUrl;

  return (
    <div {...tilt} className="pcard spotlight group h-full flex flex-col p-5 gap-4">
      <Link to={`/mini-project/${project.slug}`} className="absolute inset-0 z-10 rounded-[inherit]" aria-label={`View details for ${project.name}`} />

      <div className="flex items-center justify-between relative z-20">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono text-[11px] font-bold text-white bg-[#ff6b1a] px-1.5 py-0.5 rounded">
            {String(idx + 1).padStart(2, '0')}
          </span>
          {project.tags.map((tag, i) => (
            <span key={i} className="px-2 py-0.5 text-[9px] font-bold text-white uppercase tracking-wider rounded"
              style={{ background: tag.color.length > 1 ? `linear-gradient(135deg, ${tag.color.join(', ')})` : tag.color[0] }}>
              {tag.label}
            </span>
          ))}
        </div>
        <div className="flex gap-1.5 shrink-0">
          {project.platforms.map(p => <span key={p} title={p}>{getPlatformIcon(p)}</span>)}
        </div>
      </div>

      {hasThumbnail && (
        <div className="pcard-media relative w-full h-44 rounded-xl overflow-hidden bg-black/50 border border-white/5 flex items-center justify-center">
          {videoUrl ? (
            <VideoPlayer src={videoUrl} />
          ) : (
            <img
              src={imageUrl!.startsWith('http') ? imageUrl : `${import.meta.env.BASE_URL}${imageUrl!.startsWith('/') ? imageUrl!.slice(1) : imageUrl}`}
              alt={project.name}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
              loading="lazy" referrerPolicy="no-referrer"
            />
          )}
        </div>
      )}

      <div className="space-y-1.5">
        <h3 className="text-lg font-bold font-display text-white group-hover:text-[#ff6b1a] transition-colors">{project.name}</h3>
        <p className="text-sm text-text-muted leading-relaxed">{project.description}</p>
      </div>

      <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map(tech => <span key={tech} className="chip">{tech}</span>)}
        </div>
        <div className="flex items-center gap-2.5 relative z-20 shrink-0">
          {project.source && (
            <a id={`mini-source-${project.id}`} href={project.source} target="_blank" referrerPolicy="no-referrer"
              className="text-text-muted hover:text-[#ff6b1a] transition-colors" aria-label="Minis Source">
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <Link
            to={`/mini-project/${project.slug}`}
            aria-label={`View details for ${project.name}`}
            className="arrow-btn w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
export default MiniProjectCard;

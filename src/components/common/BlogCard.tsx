import { Link } from 'react-router-dom';
import { Calendar, Hourglass, ArrowUpRight, ArrowRight } from 'lucide-react';
import { Blog } from '../../types';
import { useTilt } from './useTilt';

interface BlogCardProps {
  blog: Blog;
  idx: number;
}

export const BlogCard = ({ blog, idx }: BlogCardProps) => {
  const tilt = useTilt(4);

  return (
    <div {...tilt} className="pcard spotlight group h-full flex flex-col">
      {/* Entire card clickable */}
      {blog.isExternal ? (
        <a
          id={`external-blog-link-${blog.id}`}
          href={blog.externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-10 rounded-[inherit]"
          aria-label={`Open ${blog.title} on Medium`}
        />
      ) : (
        <Link
          id={`internal-blog-link-${blog.id}`}
          to={`/blog/${blog.slug}`}
          className="absolute inset-0 z-10 rounded-[inherit]"
          aria-label={`Read article: ${blog.title}`}
        />
      )}

      {/* Media */}
      <div className="p-2.5 pb-0">
        <div className="pcard-media relative h-56 rounded-[0.9rem] overflow-hidden border border-white/5">
          <img
            src={blog.thumbnail}
            alt={blog.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.6deg] transition-transform duration-700 ease-out"
          />
          <span className="absolute top-3 left-3 z-20 font-mono text-[11px] font-bold tracking-widest text-[#0a0604] bg-[#ff6b1a] px-2 py-1 rounded-md">
            {String(idx + 1).padStart(2, '0')}
          </span>
          <span className="absolute top-3 right-3 z-20 bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-full text-[10px] font-mono tracking-widest uppercase text-[#ff8f4d] font-semibold">
            {blog.isExternal ? 'Medium' : 'Internal'}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex-grow flex flex-col gap-4">
        <div className="flex items-center gap-4 text-xs text-text-muted font-medium">
          <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#ff6b1a]" /> {blog.date}</span>
          <span className="flex items-center gap-1.5"><Hourglass className="w-3.5 h-3.5 text-[#ff6b1a]" /> {blog.readTime}</span>
        </div>

        <div className="space-y-2">
          <h3 className="text-xl font-bold font-display text-white leading-snug">
            <span className="bg-gradient-to-r from-[#ff6b1a] to-[#ffb020] bg-[length:0%_2px] group-hover:bg-[length:100%_2px] bg-no-repeat bg-left-bottom transition-[background-size] duration-500 pb-0.5">
              {blog.title}
            </span>
          </h3>
          <p className="text-sm text-text-muted leading-relaxed line-clamp-3">{blog.summary}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {blog.tags.map(tag => <span key={tag} className="chip">#{tag}</span>)}
        </div>

        <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
          <span className="text-sm font-semibold text-white/80 group-hover:text-[#ff6b1a] transition-colors">
            {blog.isExternal ? 'Open in Medium' : 'Read Full Article'}
          </span>
          <span className={`arrow-btn ${blog.isExternal ? 'no-rotate' : ''} w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white`}>
            {blog.isExternal ? <ArrowUpRight className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </span>
        </div>
      </div>
    </div>
  );
};
export default BlogCard;

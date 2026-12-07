import { useState } from 'react';
import { portfolioRepository } from '../data/repositories/portfolioRepository';
import { FadeIn, StaggerContainer, StaggerItem } from '../components/animations/FadeIn';
import { BlogCard } from '../components/common/BlogCard';
import { EmptyState } from '../components/common/EmptyState';

export const Blogs = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'internal' | 'medium'>('all');
  const blogs = portfolioRepository.getBlogs();

  const filteredBlogs = blogs.filter(blog => {
    if (activeTab === 'all') return true;
    if (activeTab === 'internal') return !blog.isExternal;
    if (activeTab === 'medium') return blog.isExternal;
    return true;
  });

  return (
    <div id="blogs-page" className="relative min-h-screen pt-28 pb-20 font-sans">

      {/* Visual background accents */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-brand-secondary/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-brand-primary/5 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative space-y-16">

        {/* Page Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <FadeIn direction="up">
              <span className="text-xs font-mono font-bold tracking-widest text-[#ff6b1a] uppercase font-display">TECHNICAL ARTICLES</span>
              <h1 className="text-4xl font-display font-extrabold tracking-tight text-white sm:text-5xl">Insights & <span className="text-gradient">Blueprints</span></h1>
            </FadeIn>
            <FadeIn direction="up" delay={0.15}>
              <p className="text-lg text-text-muted leading-relaxed">
                Exploring declarative animations inside Kotlin UI stacks, infrastructure engineering with Spring Cloud/Kubernetes, and clean architecture guides.
              </p>
            </FadeIn>
          </div>

          {/* Filtering tabs */}
          <FadeIn direction="up">
            <div className="flex p-1.5 rounded-xl bg-surface border border-white/5 shadow-md self-start md:self-end">
              {(['all', 'internal', 'medium'] as const).map(tab => (
                <button
                  key={tab}
                  id={`blog-tab-${tab}`}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-300 ${activeTab === tab
                    ? 'bg-[#ff6b1a] text-[#0a0604] glow-blue'
                    : 'text-[#b8a79a] hover:text-white'
                    }`}
                >
                  {tab === 'internal' ? 'Internal' : tab === 'medium' ? 'Medium' : 'All'}
                </button>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* Feature grid */}
        {filteredBlogs.length > 0 ? (
          <StaggerContainer key={activeTab}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredBlogs.map((blog, idx) => (
                <StaggerItem key={blog.id}>
                  <BlogCard blog={blog} idx={idx} />
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>
        ) : (
          <EmptyState
            title="No data"
            description={`No articles found under the "${activeTab === 'internal' ? 'Internal' : activeTab === 'medium' ? 'Medium' : activeTab}" category.`}
            onReset={() => setActiveTab('all')}
            resetLabel="Show All Articles"
          />
        )}

      </div>
    </div>
  );
};
export default Blogs;

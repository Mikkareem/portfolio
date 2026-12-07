import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { portfolioRepository } from '../data/repositories/portfolioRepository';
import { ProjectDetailLayout } from '../components/common/ProjectDetailLayout';

export const MiniProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const projects = portfolioRepository.getMiniProjects();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen pt-36 text-center space-y-4 font-sans">
        <h2 className="text-2xl font-display font-bold text-white">Project Specification Not Found</h2>
        <p className="text-text-muted">The system could not retrieve the target release metadata.</p>
        <Link to="/mini-projects" className="btn-primary px-5 py-2.5 text-sm"><ArrowLeft className="w-4 h-4" /> Back to Catalog</Link>
      </div>
    );
  }

  return (
    <ProjectDetailLayout key={project.slug} project={project} slides={project.screenshots ?? []} backTo="/mini-projects"
      backLabel="Return to Mini Projects" basePath="/mini-project" siblings={projects} />
  );
};
export default MiniProjectDetail;

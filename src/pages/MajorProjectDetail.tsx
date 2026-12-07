import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { portfolioRepository } from '../data/repositories/portfolioRepository';
import { ProjectDetailLayout } from '../components/common/ProjectDetailLayout';

export const MajorProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const projects = portfolioRepository.getMajorProjects();
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen pt-36 text-center space-y-4 font-sans">
        <h2 className="text-2xl font-display font-bold text-white">Project Specification Not Found</h2>
        <p className="text-text-muted">The system could not retrieve the target release metadata.</p>
        <Link to="/projects" className="btn-primary px-5 py-2.5 text-sm"><ArrowLeft className="w-4 h-4" /> Back to Catalog</Link>
      </div>
    );
  }

  const slides = [project.thumbnailImage, ...(project.screenshots ?? [])].filter(Boolean);
  return (
    <ProjectDetailLayout key={project.slug} project={project} slides={slides} backTo="/projects"
      backLabel="Return to Catalog" basePath="/project" siblings={projects} />
  );
};
export default MajorProjectDetail;

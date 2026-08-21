import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsApi } from '../../api/projects.api';
import { IProject } from '@habique/shared';
import { BeforeAfterSlider } from '../../components/ui/BeforeAfterSlider';
import { Button } from '../../components/ui/Button';
import { ProjectCard } from '../../components/projects/ProjectCard';
import { ArrowLeft, ArrowRight, MapPin, Calendar, Layers, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<IProject | null>(null);
  const [related, setRelated] = useState<IProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const fetchProject = async () => {
      setIsLoading(true);
      try {
        const data = await projectsApi.getBySlug(slug);
        setProject(data.project);
        setRelated(data.related || []);

        updatePageSEO({
          title: data.project.title,
          description: data.project.description,
          image: data.project.coverImage,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'RealEstateListing',
            name: data.project.title,
            description: data.project.description,
            image: data.project.coverImage,
          },
        });
      } catch (err) {
        console.error('Failed to load project:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-stone-500 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
        <span className="text-xs uppercase tracking-widest font-mono">Loading project dossier...</span>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-8">
        <h2 className="text-3xl font-serif text-[#171717] mb-4">Project Not Found</h2>
        <p className="text-sm text-[#6B675F] mb-8">The requested architectural commission could not be located.</p>
        <Button to="/projects" variant="primary" icon={<ArrowLeft className="w-4 h-4" />}>
          Return to Portfolio
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24">
      {/* Back Link */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-6">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-[#6B675F] hover:text-[#171717] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>

      {/* Project Hero Image */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-12">
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-sm overflow-hidden bg-stone-900 shadow-2xl border border-[#171717]/10">
          <img
            src={project.coverImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

          {/* Overlay Title & Category */}
          <div className="absolute bottom-8 left-8 right-8">
            <span className="px-3 py-1 bg-[#A58B68] text-white text-[11px] uppercase tracking-widest font-semibold rounded-xs">
              {project.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl text-[#F4F1EB] mt-3 uppercase font-light">
              {project.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Project Metadata Table & Brief */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
        {/* Left Column: Metadata Specifications (4 cols) */}
        <div className="lg:col-span-4 bg-[#EBE7DF]/70 p-6 sm:p-8 rounded-sm border border-[#171717]/10 space-y-4 h-fit">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] pb-3 border-b border-[#171717]/10">
            Project Specifications
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1.5 border-b border-[#171717]/5">
              <span className="text-[#6B675F]">Location:</span>
              <span className="font-semibold text-[#171717]">{project.location}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#171717]/5">
              <span className="text-[#6B675F]">Category:</span>
              <span className="font-semibold text-[#171717]">{project.category}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#171717]/5">
              <span className="text-[#6B675F]">Area:</span>
              <span className="font-semibold text-[#171717]">{project.area}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#171717]/5">
              <span className="text-[#6B675F]">Year Completed:</span>
              <span className="font-semibold text-[#171717]">{project.year}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-[#171717]/5">
              <span className="text-[#6B675F]">Scope of Work:</span>
              <span className="font-semibold text-[#171717] text-right">{project.scope}</span>
            </div>
            <div className="flex justify-between py-1.5">
              <span className="text-[#6B675F]">Status:</span>
              <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> {project.status}
              </span>
            </div>
          </div>

          <div className="pt-4">
            <Button to="/contact" variant="primary" size="sm" className="w-full" icon={<ArrowRight className="w-4 h-4" />}>
              Commission Similar Space
            </Button>
          </div>
        </div>

        {/* Right Column: Narrative, Concept & Design Approach (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          <div>
            <h2 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] mb-2">
              Project Concept & Narrative
            </h2>
            <p className="text-base sm:text-lg text-[#171717] font-light leading-relaxed">
              {project.description}
            </p>
          </div>

          {project.concept && (
            <div className="p-6 bg-[#EBE7DF]/40 rounded-sm border border-[#171717]/8">
              <h3 className="font-serif text-2xl text-[#171717] mb-2">Architectural Intent</h3>
              <p className="text-sm text-[#6B675F] leading-relaxed">
                {project.concept}
              </p>
            </div>
          )}

          {project.designApproach && (
            <div>
              <h3 className="font-serif text-2xl text-[#171717] mb-2">Design & Materiality Approach</h3>
              <p className="text-sm text-[#6B675F] leading-relaxed">
                {project.designApproach}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Before / After Section (if available) */}
      {project.beforeImage && project.afterImage && (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
          <div className="mb-6">
            <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
              Spatial Metamorphosis
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-1">
              Before & After Comparison
            </h3>
            <p className="text-xs text-[#6B675F] mt-1">
              Drag the center slider to inspect structural and interior transformations.
            </p>
          </div>

          <BeforeAfterSlider
            beforeImage={project.beforeImage}
            afterImage={project.afterImage}
            beforeLabel="Pre-Execution Condition"
            afterLabel="Completed Habique Habitat"
          />
        </div>
      )}

      {/* Material Palette Swatches */}
      {project.materials && project.materials.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
              Materiality
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-1">
              Specified Tactile Elements
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.materials.map((mat, i) => (
              <div key={i} className="bg-[#EBE7DF]/70 p-6 rounded-sm border border-[#171717]/8">
                <span className="text-[10px] uppercase tracking-widest text-[#A58B68] font-mono font-semibold">
                  {mat.category}
                </span>
                <h4 className="font-serif text-xl text-[#171717] mt-1">{mat.name}</h4>
                {mat.description && (
                  <p className="text-xs text-[#6B675F] mt-2 leading-relaxed">{mat.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* High-Resolution Project Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-20">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
              Visual Documentation
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-1">
              Commission Gallery
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.gallery.map((imgUrl, i) => (
              <div
                key={i}
                onClick={() => setSelectedGalleryImage(imgUrl)}
                className="aspect-[4/3] rounded-sm overflow-hidden bg-stone-900 cursor-pointer group shadow-sm border border-[#171717]/10"
              >
                <img
                  src={imgUrl}
                  alt={`${project.title} gallery photo ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedGalleryImage && (
        <div
          onClick={() => setSelectedGalleryImage(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
        >
          <img
            src={selectedGalleryImage}
            alt="Enlarged view"
            className="max-w-full max-h-[90vh] object-contain rounded-sm"
          />
        </div>
      )}

      {/* Related Commissions */}
      {related.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 border-t border-[#171717]/10 pt-16">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
              Explore More
            </span>
            <h3 className="font-serif text-3xl text-[#171717] mt-1">
              Related Commissions
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((item) => (
              <ProjectCard key={item._id || item.slug} project={item} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

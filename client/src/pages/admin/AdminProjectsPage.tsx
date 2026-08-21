import React, { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { projectsApi } from '../../api/projects.api';
import { uploadsApi } from '../../api/uploads.api';
import { IProject, ProjectCategory } from '@habique/shared';
import { useToast } from '../../context/ToastContext';
import { Plus, Edit2, Trash2, Upload, X, Loader2, Check } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const AdminProjectsPage: React.FC = () => {
  const toast = useToast();
  const [projects, setProjects] = useState<IProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Modal / Form state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<IProject | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<Partial<IProject>>({
    title: '',
    category: 'Villas',
    location: '',
    year: new Date().getFullYear(),
    area: '4,500 sq.ft',
    scope: 'Architecture & Interior Design',
    status: 'Completed',
    description: '',
    concept: '',
    designApproach: '',
    coverImage: '',
    gallery: [],
    beforeImage: '',
    afterImage: '',
    featured: false,
    published: true,
  });

  const fetchProjects = async () => {
    setIsLoading(true);
    try {
      const res = await projectsApi.getAll({ limit: 100 });
      if (res.data) setProjects(res.data);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleOpenCreate = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      category: 'Villas',
      location: '',
      year: new Date().getFullYear(),
      area: '4,500 sq.ft',
      scope: 'Architecture & Interior Design',
      status: 'Completed',
      description: '',
      concept: '',
      designApproach: '',
      coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      gallery: [],
      featured: false,
      published: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (project: IProject) => {
    setEditingProject(project);
    setFormData({ ...project });
    setIsModalOpen(true);
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || !e.target.files[0]) return;
    try {
      const url = await uploadsApi.uploadImage(e.target.files[0]);
      setFormData((prev) => ({ ...prev, coverImage: url }));
      toast.success('Cover image uploaded.');
    } catch {
      toast.error('Failed to upload image.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.coverImage || !formData.description) {
      toast.error('Please provide project title, cover image, and description.');
      return;
    }

    setIsSaving(true);
    try {
      if (editingProject && (editingProject._id || editingProject.id)) {
        const id = editingProject._id || editingProject.id || '';
        await projectsApi.update(id, formData);
        toast.success('Project updated.');
      } else {
        await projectsApi.create(formData);
        toast.success('Project created successfully.');
      }
      setIsModalOpen(false);
      fetchProjects();
    } catch (err: any) {
      toast.error(err.message || 'Failed to save project.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this project commission permanently?')) return;
    try {
      await projectsApi.delete(id);
      setProjects((prev) => prev.filter((p) => p._id !== id && p.id !== id));
      toast.success('Project removed.');
    } catch {
      toast.error('Failed to delete project.');
    }
  };

  return (
    <div className="space-y-8">
      <AdminHeader title="Project Portfolio CMS" />

      {/* Action Bar */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-stone-500">
          Manage public architectural portfolio commissions, galleries, and metadata.
        </p>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-xs text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Project</span>
        </button>
      </div>

      {/* Projects Grid */}
      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading CMS records...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p._id || p.slug} className="bg-white rounded-sm border border-stone-200 overflow-hidden shadow-xs flex flex-col justify-between">
              <div>
                <div className="aspect-[16/10] bg-stone-100 relative">
                  <img src={p.coverImage} alt={p.title} className="w-full h-full object-cover" />
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/70 text-white text-[10px] uppercase font-semibold rounded-xs">
                    {p.category}
                  </div>
                  {p.featured && (
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#A58B68] text-white text-[10px] uppercase font-semibold rounded-xs">
                      Featured
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-serif text-lg text-stone-900 font-semibold truncate">{p.title}</h3>
                  <p className="text-xs text-stone-500">{p.location} • {p.year}</p>
                </div>
              </div>

              <div className="p-4 border-t border-stone-200 flex items-center justify-between bg-stone-50/50">
                <span className={`text-[10px] uppercase font-semibold ${p.published ? 'text-emerald-700' : 'text-stone-400'}`}>
                  {p.published ? 'Published' : 'Draft'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEdit(p)}
                    className="p-1.5 text-stone-600 hover:text-stone-900 transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(p._id || p.id || '')}
                    className="p-1.5 text-stone-400 hover:text-rose-700 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Edit / Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl max-h-[90vh] rounded-sm shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h3 className="font-serif text-2xl text-stone-900 font-semibold">
                {editingProject ? 'Edit Commission' : 'Create New Project'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-stone-400 hover:text-stone-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as ProjectCategory })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Villas">Villas</option>
                    <option value="Apartments">Apartments</option>
                    <option value="Interiors">Interiors</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Renovation">Renovation</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Location *</label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Year *</label>
                  <input
                    type="number"
                    required
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value, 10) })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Area *</label>
                  <input
                    type="text"
                    required
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Scope of Work *</label>
                <input
                  type="text"
                  required
                  value={formData.scope}
                  onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Cover Image URL *</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={formData.coverImage}
                    onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                    className="flex-1 px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  />
                  <label className="px-3 py-2 bg-stone-200 hover:bg-stone-300 rounded-xs cursor-pointer flex items-center gap-1 font-semibold">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload</span>
                    <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Architectural Concept</label>
                  <textarea
                    rows={2}
                    value={formData.concept}
                    onChange={(e) => setFormData({ ...formData, concept: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none resize-none"
                  />
                </div>
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Design & Materials Approach</label>
                  <textarea
                    rows={2}
                    value={formData.designApproach}
                    onChange={(e) => setFormData({ ...formData, designApproach: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none resize-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="rounded-xs"
                  />
                  <span className="font-semibold text-stone-800">Feature on Homepage</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    className="rounded-xs"
                  />
                  <span className="font-semibold text-stone-800">Publish to Live Site</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" isLoading={isSaving} size="sm" variant="primary">
                  Save Project
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

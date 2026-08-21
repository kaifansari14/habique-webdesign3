import React, { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { servicesApi } from '../../api/services.api';
import { IService } from '@habique/shared';
import { useToast } from '../../context/ToastContext';
import { Plus, Edit2, Trash2, X, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const AdminServicesPage: React.FC = () => {
  const toast = useToast();
  const [services, setServices] = useState<IService[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<IService | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<Partial<IService>>({
    title: '',
    shortDescription: '',
    description: '',
    heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
    deliverables: [],
    published: true,
  });

  const [deliverablesText, setDeliverablesText] = useState('');

  const fetchServices = async () => {
    setIsLoading(true);
    try {
      const data = await servicesApi.getAll();
      setServices(data);
    } catch (err) {
      console.error('Failed to load services:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleOpenCreate = () => {
    setEditingService(null);
    setFormData({
      title: '',
      shortDescription: '',
      description: '',
      heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop',
      deliverables: [],
      published: true,
    });
    setDeliverablesText('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (svc: IService) => {
    setEditingService(svc);
    setFormData({ ...svc });
    setDeliverablesText((svc.deliverables || []).join('\n'));
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.shortDescription || !formData.description) {
      toast.error('Please complete title, short description, and full description.');
      return;
    }

    setIsSaving(true);
    const parsedDeliverables = deliverablesText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload = {
      ...formData,
      deliverables: parsedDeliverables,
    };

    try {
      if (editingService && (editingService._id || editingService.id)) {
        await servicesApi.update(editingService._id || editingService.id || '', payload);
        toast.success('Discipline updated.');
      } else {
        await servicesApi.create(payload);
        toast.success('Discipline created.');
      }
      setIsModalOpen(false);
      fetchServices();
    } catch (err: any) {
      toast.error(err.message || 'Failed to save service.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this discipline?')) return;
    try {
      await servicesApi.delete(id);
      setServices((prev) => prev.filter((s) => s._id !== id && s.id !== id));
      toast.success('Discipline removed.');
    } catch {
      toast.error('Failed to delete service.');
    }
  };

  return (
    <div className="space-y-8">
      <AdminHeader title="Service Disciplines CMS" />

      <div className="flex items-center justify-between">
        <p className="text-xs text-stone-500">
          Manage architectural practices, scope deliverables, and workflow methodologies.
        </p>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-xs text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Discipline</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading disciplines...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((svc) => (
            <div key={svc._id || svc.slug} className="bg-white p-6 rounded-sm border border-stone-200 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-xl text-stone-900 font-semibold">{svc.title}</h3>
                  <span className={`text-[10px] uppercase font-semibold ${svc.published ? 'text-emerald-700' : 'text-stone-400'}`}>
                    {svc.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{svc.shortDescription}</p>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-stone-100 pt-4">
                <button onClick={() => handleOpenEdit(svc)} className="p-1.5 text-stone-600 hover:text-stone-900">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(svc._id || svc.id || '')} className="p-1.5 text-stone-400 hover:text-rose-700">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] rounded-sm shadow-2xl overflow-y-auto p-6 sm:p-8 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h3 className="font-serif text-2xl text-stone-900 font-semibold">
                {editingService ? 'Edit Discipline' : 'New Discipline'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-stone-400 hover:text-stone-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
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
                <label className="block uppercase font-semibold text-stone-600 mb-1">Short Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Full Description *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Hero Image URL *</label>
                <input
                  type="text"
                  required
                  value={formData.heroImage}
                  onChange={(e) => setFormData({ ...formData, heroImage: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Deliverables (One per line)</label>
                <textarea
                  rows={4}
                  value={deliverablesText}
                  onChange={(e) => setDeliverablesText(e.target.value)}
                  placeholder="BIM Modeling&#10;Structural Drawings&#10;Tender Packages"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                />
                <span className="font-semibold text-stone-800">Publish on Website</span>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" isLoading={isSaving} size="sm" variant="primary">
                  Save Discipline
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

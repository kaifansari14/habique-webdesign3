import React, { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { testimonialsApi } from '../../api/testimonials.api';
import { ITestimonial } from '@habique/shared';
import { useToast } from '../../context/ToastContext';
import { Plus, Edit2, Trash2, X, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const AdminTestimonialsPage: React.FC = () => {
  const toast = useToast();
  const [testimonials, setTestimonials] = useState<ITestimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ITestimonial | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<Partial<ITestimonial>>({
    clientName: '',
    project: '',
    location: '',
    quote: '',
    image: '',
    rating: 5,
    published: true,
  });

  const fetchTestimonials = async () => {
    setIsLoading(true);
    try {
      const data = await testimonialsApi.getAll();
      setTestimonials(data);
    } catch (err) {
      console.error('Failed to load testimonials:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormData({
      clientName: '',
      project: '',
      location: '',
      quote: '',
      image: '',
      rating: 5,
      published: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: ITestimonial) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.clientName || !formData.project || !formData.quote) {
      toast.error('Client name, project name, and quote are required.');
      return;
    }

    setIsSaving(true);
    try {
      if (editingItem && (editingItem._id || editingItem.id)) {
        await testimonialsApi.update(editingItem._id || editingItem.id || '', formData);
        toast.success('Testimonial updated.');
      } else {
        await testimonialsApi.create(formData);
        toast.success('Testimonial created.');
      }
      setIsModalOpen(false);
      fetchTestimonials();
    } catch (err: any) {
      toast.error(err.message || 'Failed to save testimonial.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this client testimonial?')) return;
    try {
      await testimonialsApi.delete(id);
      setTestimonials((prev) => prev.filter((t) => t._id !== id && t.id !== id));
      toast.success('Testimonial removed.');
    } catch {
      toast.error('Failed to delete.');
    }
  };

  return (
    <div className="space-y-8">
      <AdminHeader title="Client Stories CMS" />

      <div className="flex items-center justify-between">
        <p className="text-xs text-stone-500">
          Manage authentic patron reflections and reviews. (Do not invent fake statistics).
        </p>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-xs text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Client Story</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading testimonials...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div key={item._id} className="bg-white p-6 rounded-sm border border-stone-200 shadow-xs flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-[#A58B68]">{'★'.repeat(item.rating || 5)}</div>
                  <span className={`text-[10px] uppercase font-semibold ${item.published ? 'text-emerald-700' : 'text-stone-400'}`}>
                    {item.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs italic text-stone-700 leading-relaxed font-serif">&ldquo;{item.quote}&rdquo;</p>
                <div className="pt-2 border-t border-stone-100">
                  <div className="text-xs font-semibold text-stone-900">{item.clientName}</div>
                  <div className="text-[11px] text-stone-500">{item.project} • {item.location}</div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-stone-100 pt-3">
                <button onClick={() => handleOpenEdit(item)} className="p-1.5 text-stone-600 hover:text-stone-900">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(item._id || item.id || '')} className="p-1.5 text-stone-400 hover:text-rose-700">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-sm shadow-2xl p-6 sm:p-8 space-y-6 text-xs">
            <div className="flex items-center justify-between border-b border-stone-200 pb-4">
              <h3 className="font-serif text-2xl text-stone-900 font-semibold">
                {editingItem ? 'Edit Client Story' : 'New Client Story'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-stone-400 hover:text-stone-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block uppercase font-semibold text-stone-600 mb-1">Project Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.project}
                    onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                  />
                </div>
              </div>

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
                <label className="block uppercase font-semibold text-stone-600 mb-1">Quote Text *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.quote}
                  onChange={(e) => setFormData({ ...formData, quote: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none resize-none"
                />
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Avatar Image URL</label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                />
                <span className="font-semibold text-stone-800">Publish on Testimonials Page</span>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" isLoading={isSaving} size="sm" variant="primary">
                  Save Story
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

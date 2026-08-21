import React, { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { faqsApi } from '../../api/faqs.api';
import { IFAQ } from '@habique/shared';
import { useToast } from '../../context/ToastContext';
import { Plus, Edit2, Trash2, X, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const AdminFAQsPage: React.FC = () => {
  const toast = useToast();
  const [faqs, setFaqs] = useState<IFAQ[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<IFAQ | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<Partial<IFAQ>>({
    question: '',
    answer: '',
    category: 'General',
    order: 0,
    published: true,
  });

  const fetchFaqs = async () => {
    setIsLoading(true);
    try {
      const data = await faqsApi.getAll();
      setFaqs(data);
    } catch (err) {
      console.error('Failed to load FAQs:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, []);

  const handleOpenCreate = () => {
    setEditingFaq(null);
    setFormData({
      question: '',
      answer: '',
      category: 'General',
      order: faqs.length + 1,
      published: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (faq: IFAQ) => {
    setEditingFaq(faq);
    setFormData({ ...faq });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.question || !formData.answer) {
      toast.error('Question and Answer are required.');
      return;
    }

    setIsSaving(true);
    try {
      if (editingFaq && (editingFaq._id || editingFaq.id)) {
        await faqsApi.update(editingFaq._id || editingFaq.id || '', formData);
        toast.success('FAQ updated.');
      } else {
        await faqsApi.create(formData);
        toast.success('FAQ created.');
      }
      setIsModalOpen(false);
      fetchFaqs();
    } catch (err: any) {
      toast.error(err.message || 'Failed to save FAQ.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this FAQ?')) return;
    try {
      await faqsApi.delete(id);
      setFaqs((prev) => prev.filter((f) => f._id !== id && f.id !== id));
      toast.success('FAQ removed.');
    } catch {
      toast.error('Failed to delete FAQ.');
    }
  };

  return (
    <div className="space-y-8">
      <AdminHeader title="Frequently Asked Questions CMS" />

      <div className="flex items-center justify-between">
        <p className="text-xs text-stone-500">
          Manage common inquiries regarding turnkey timelines, costing, AI Studio, and materials.
        </p>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-xs text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ</span>
        </button>
      </div>

      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading FAQs...</span>
        </div>
      ) : (
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq._id} className="bg-white p-6 rounded-sm border border-stone-200 shadow-xs flex items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="flex items-center gap-3">
                  <span className="px-2 py-0.5 bg-stone-100 border border-stone-200 text-stone-600 text-[10px] uppercase font-semibold rounded-xs">
                    {faq.category}
                  </span>
                  <span className={`text-[10px] uppercase font-semibold ${faq.published ? 'text-emerald-700' : 'text-stone-400'}`}>
                    {faq.published ? 'Published' : 'Hidden'}
                  </span>
                </div>
                <h3 className="font-serif text-lg text-stone-900 font-semibold">{faq.question}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{faq.answer}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => handleOpenEdit(faq)} className="p-1.5 text-stone-600 hover:text-stone-900">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button onClick={() => handleDelete(faq._id || faq.id || '')} className="p-1.5 text-stone-400 hover:text-rose-700">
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
                {editingFaq ? 'Edit FAQ' : 'New FAQ'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-stone-400 hover:text-stone-900">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                >
                  <option value="General">General</option>
                  <option value="Process">Process</option>
                  <option value="Pricing">Pricing</option>
                  <option value="Materials">Materials</option>
                  <option value="Execution">Execution</option>
                  <option value="AI Studio">AI Studio</option>
                </select>
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Question *</label>
                <input
                  type="text"
                  required
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block uppercase font-semibold text-stone-600 mb-1">Answer *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.answer}
                  onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                />
                <span className="font-semibold text-stone-800">Publish to FAQ List</span>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-200">
                <Button type="button" variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" isLoading={isSaving} size="sm" variant="primary">
                  Save FAQ
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

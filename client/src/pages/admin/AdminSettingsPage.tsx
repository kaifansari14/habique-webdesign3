import React, { useState } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { useSettings } from '../../context/SettingsContext';
import { useToast } from '../../context/ToastContext';
import { Button } from '../../components/ui/Button';
import { Save, Building2, Phone, Mail, Globe, MapPin, Sparkles } from 'lucide-react';
import { ISiteSettings } from '@habique/shared';

export const AdminSettingsPage: React.FC = () => {
  const { settings, updateSettings } = useSettings();
  const toast = useToast();

  const [formData, setFormData] = useState<ISiteSettings>({ ...settings });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateSettings(formData);
      toast.success('Website operational settings updated successfully.');
    } catch {
      toast.error('Failed to update settings.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <AdminHeader title="Website & Business Settings CMS" />

      <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl text-xs">
        {/* Brand & Identity */}
        <div className="bg-white p-6 sm:p-8 rounded-sm border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] pb-2 border-b border-stone-200 flex items-center gap-2">
            <Building2 className="w-4 h-4" /> Brand & Positioning
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Brand Name</label>
              <input
                type="text"
                value={formData.brandName}
                onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Brand Tagline</label>
              <input
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Contact Information (Editable - No hard-coded numbers) */}
        <div className="bg-white p-6 sm:p-8 rounded-sm border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] pb-2 border-b border-stone-200 flex items-center gap-2">
            <Phone className="w-4 h-4" /> Contact & Direct Concierge
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Primary Studio Phone</label>
              <input
                type="text"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">WhatsApp Concierge Number</label>
              <input
                type="text"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Studio Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Studio Physical Address</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">City, State & Postal Code</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="bg-white p-6 sm:p-8 rounded-sm border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] pb-2 border-b border-stone-200 flex items-center gap-2">
            <Globe className="w-4 h-4" /> Official Social Channels
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Instagram URL</label>
              <input
                type="text"
                value={formData.instagram}
                onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">LinkedIn URL</label>
              <input
                type="text"
                value={formData.linkedin}
                onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Facebook URL</label>
              <input
                type="text"
                value={formData.facebook}
                onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Top Announcement Bar */}
        <div className="bg-white p-6 sm:p-8 rounded-sm border border-stone-200 shadow-xs space-y-4">
          <h3 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] pb-2 border-b border-stone-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4" /> Top Announcement Bar Banner
          </h3>

          <div className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={formData.announcementBar?.enabled || false}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  announcementBar: {
                    ...formData.announcementBar,
                    text: formData.announcementBar?.text || '',
                    enabled: e.target.checked,
                  },
                })
              }
            />
            <span className="font-semibold text-stone-800">Enable Announcement Bar</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Banner Announcement Text</label>
              <input
                type="text"
                value={formData.announcementBar?.text || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    announcementBar: {
                      ...formData.announcementBar,
                      enabled: formData.announcementBar?.enabled || false,
                      text: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
            <div>
              <label className="block uppercase font-semibold text-stone-600 mb-1">Banner Action Link</label>
              <input
                type="text"
                value={formData.announcementBar?.link || ''}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    announcementBar: {
                      ...formData.announcementBar,
                      enabled: formData.announcementBar?.enabled || false,
                      text: formData.announcementBar?.text || '',
                      link: e.target.value,
                    },
                  })
                }
                className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <Button type="submit" isLoading={isSaving} variant="primary" size="lg" icon={<Save className="w-4 h-4" />}>
            Save All Website Settings
          </Button>
        </div>
      </form>
    </div>
  );
};

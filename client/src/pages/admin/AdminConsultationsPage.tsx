import React, { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { consultationsApi } from '../../api/consultations.api';
import { IConsultation } from '@habique/shared';
import { useToast } from '../../context/ToastContext';
import { CalendarCheck, Loader2 } from 'lucide-react';

export const AdminConsultationsPage: React.FC = () => {
  const toast = useToast();
  const [consultations, setConsultations] = useState<IConsultation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchConsultations = async () => {
    setIsLoading(true);
    try {
      const data = await consultationsApi.getAll();
      setConsultations(data);
    } catch (err) {
      console.error('Failed to load consultations:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchConsultations();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const updated = await consultationsApi.updateStatus(id, newStatus);
      setConsultations((prev) => prev.map((c) => (c._id === id || c.id === id ? updated : c)));
      toast.success(`Consultation marked as ${newStatus}.`);
    } catch {
      toast.error('Failed to update consultation.');
    }
  };

  return (
    <div className="space-y-8">
      <AdminHeader title="Design Consultation Bookings" />

      <p className="text-xs text-stone-500">
        Review client appointment bookings for Virtual Conferences, Studio Meetings, and On-Site Evaluations.
      </p>

      {isLoading ? (
        <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
          <span className="text-xs uppercase tracking-widest font-mono">Loading consultations...</span>
        </div>
      ) : consultations.length === 0 ? (
        <div className="py-20 text-center text-stone-500 text-xs bg-white border border-stone-200 rounded-sm">
          No design consultations scheduled currently.
        </div>
      ) : (
        <div className="bg-white rounded-sm border border-stone-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Client Contact</th>
                  <th className="p-4">Format</th>
                  <th className="p-4">Scheduled Slot</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {consultations.map((c) => (
                  <tr key={c._id || c.id} className="hover:bg-stone-50/80 transition-colors">
                    <td className="p-4">
                      <div className="font-semibold text-stone-900 text-sm">{c.name}</div>
                      <div className="text-stone-500 font-mono text-[11px]">{c.email}</div>
                      <div className="text-stone-500 text-[11px]">{c.phone}</div>
                    </td>
                    <td className="p-4">
                      <span className="font-medium text-stone-900">{c.consultationType}</span>
                    </td>
                    <td className="p-4">
                      <div className="font-semibold text-stone-900">{c.preferredDate}</div>
                      <div className="text-stone-500 text-[11px]">{c.preferredTime}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-xs text-[10px] uppercase font-semibold ${c.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <select
                        value={c.status}
                        onChange={(e) => handleStatusChange(c._id || c.id || '', e.target.value)}
                        className="px-2 py-1 bg-white border border-stone-300 rounded-xs text-xs focus:outline-none cursor-pointer"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="rescheduled">Rescheduled</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

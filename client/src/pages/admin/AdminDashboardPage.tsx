import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { StatCard } from '../../components/admin/StatCard';
import { LeadStatusBadge } from '../../components/admin/LeadStatusBadge';
import { leadsApi } from '../../api/leads.api';
import { projectsApi } from '../../api/projects.api';
import { aiApi } from '../../api/ai.api';
import { consultationsApi } from '../../api/consultations.api';
import { ILead, IProject, IAIGeneration, IConsultation } from '@habique/shared';
import { Users, FolderKanban, Sparkles, CalendarCheck, ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const AdminDashboardPage: React.FC = () => {
  const toast = useToast();
  const [leads, setLeads] = useState<ILead[]>([]);
  const [projectsCount, setProjectsCount] = useState<number>(0);
  const [aiGenerations, setAiGenerations] = useState<IAIGeneration[]>([]);
  const [consultations, setConsultations] = useState<IConsultation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [leadsRes, projectsRes, aiRes, consultRes] = await Promise.all([
          leadsApi.getAll({ limit: 8 }),
          projectsApi.getAll({ limit: 1 }),
          aiApi.getAll({ limit: 6 }),
          consultationsApi.getAll(),
        ]);

        if (leadsRes.data) setLeads(leadsRes.data);
        if (projectsRes.pagination) setProjectsCount(projectsRes.pagination.total);
        if (aiRes.data) setAiGenerations(aiRes.data);
        if (consultRes) setConsultations(consultRes);
      } catch (err) {
        console.error('Failed to load dashboard:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleStatusChange = async (leadId: string, newStatus: string) => {
    try {
      await leadsApi.updateStatus(leadId, newStatus);
      setLeads((prev) =>
        prev.map((l) => (l._id === leadId || l.id === leadId ? { ...l, status: newStatus as any } : l))
      );
      toast.success(`Lead status updated to ${newStatus}`);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  if (isLoading) {
    return (
      <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
        <span className="text-xs uppercase tracking-widest font-mono">Loading operations dashboard...</span>
      </div>
    );
  }

  const newLeadsCount = leads.filter((l) => l.status === 'new').length;

  return (
    <div className="space-y-8">
      <AdminHeader title="Executive Overview" />

      {/* KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Leads & Inquiries"
          value={leads.length}
          subtitle={`${newLeadsCount} new unprocessed inquiries`}
          icon={<Users className="w-6 h-6 text-blue-700" />}
          trend="Live Pipeline"
        />
        <StatCard
          title="Active Projects in CMS"
          value={projectsCount}
          subtitle="Portfolio projects online"
          icon={<FolderKanban className="w-6 h-6 text-amber-700" />}
        />
        <StatCard
          title="AI Studio Generations"
          value={aiGenerations.length}
          subtitle="Concepts rendered by visitors"
          icon={<Sparkles className="w-6 h-6 text-purple-700" />}
        />
        <StatCard
          title="Consultations Booked"
          value={consultations.length}
          subtitle="Scheduled discovery sessions"
          icon={<CalendarCheck className="w-6 h-6 text-emerald-700" />}
        />
      </div>

      {/* Recent Leads Table */}
      <div className="bg-white rounded-sm border border-stone-200 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-stone-200 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl text-stone-900 font-semibold">
              Recent Project Inquiries
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Prospective clients submitting briefs via contact forms and cost estimator.
            </p>
          </div>
          <Link
            to="/admin/leads"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-800 hover:text-[#A58B68] uppercase tracking-wider"
          >
            <span>View All Leads</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase tracking-wider font-semibold">
              <tr>
                <th className="p-4">Name / Contact</th>
                <th className="p-4">Discipline / Brief</th>
                <th className="p-4">Location & Budget</th>
                <th className="p-4">Source</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {leads.slice(0, 6).map((lead) => (
                <tr key={lead._id || lead.id} className="hover:bg-stone-50/80 transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-stone-900 text-sm">{lead.name}</div>
                    <div className="text-stone-500 font-mono text-[11px]">{lead.email}</div>
                    <div className="text-stone-500 text-[11px]">{lead.phone}</div>
                  </td>
                  <td className="p-4">
                    <div className="font-medium text-stone-900">{lead.projectType || 'General Enquiry'}</div>
                    {lead.message && (
                      <p className="text-stone-500 truncate max-w-xs mt-0.5 text-[11px]">
                        {lead.message}
                      </p>
                    )}
                  </td>
                  <td className="p-4">
                    <div>{lead.location || 'N/A'}</div>
                    <div className="text-stone-500 font-medium">{lead.budget || 'Custom'}</div>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-stone-100 border border-stone-200 rounded-xs text-[10px] uppercase font-mono">
                      {lead.source}
                    </span>
                  </td>
                  <td className="p-4">
                    <LeadStatusBadge status={lead.status} />
                  </td>
                  <td className="p-4 text-right">
                    <select
                      value={lead.status}
                      onChange={(e) => handleStatusChange(lead._id || lead.id || '', e.target.value)}
                      className="px-2 py-1 bg-white border border-stone-300 rounded-xs text-xs focus:outline-none cursor-pointer"
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="qualified">Qualified</option>
                      <option value="site_visit">Site Visit</option>
                      <option value="proposal">Proposal</option>
                      <option value="won">Won</option>
                      <option value="lost">Lost</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

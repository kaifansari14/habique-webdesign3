import React, { useState, useEffect } from 'react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { LeadStatusBadge } from '../../components/admin/LeadStatusBadge';
import { leadsApi } from '../../api/leads.api';
import { ILead, LeadStatus } from '@habique/shared';
import { useToast } from '../../context/ToastContext';
import { Search, Download, Trash2, MessageSquarePlus, X, Loader2, Calendar } from 'lucide-react';
import { Button } from '../../components/ui/Button';

export const AdminLeadsPage: React.FC = () => {
  const toast = useToast();
  const [leads, setLeads] = useState<ILead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLead, setSelectedLead] = useState<ILead | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sourceFilter, setSourceFilter] = useState('all');
  const [newNote, setNewNote] = useState('');
  const [isAddingNote, setIsAddingNote] = useState(false);

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const res = await leadsApi.getAll({
        search: searchQuery.trim() || undefined,
        status: statusFilter !== 'all' ? statusFilter : undefined,
        source: sourceFilter !== 'all' ? sourceFilter : undefined,
      });
      if (res.data) setLeads(res.data);
    } catch (err) {
      console.error('Failed to load leads:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timeout = setTimeout(fetchLeads, 200);
    return () => clearTimeout(timeout);
  }, [searchQuery, statusFilter, sourceFilter]);

  const handleStatusChange = async (leadId: string, status: LeadStatus) => {
    try {
      const updated = await leadsApi.updateStatus(leadId, status);
      setLeads((prev) => prev.map((l) => (l._id === leadId ? updated : l)));
      if (selectedLead && selectedLead._id === leadId) {
        setSelectedLead(updated);
      }
      toast.success(`Status updated to ${status}`);
    } catch {
      toast.error('Failed to update status.');
    }
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNote.trim()) return;

    setIsAddingNote(true);
    try {
      const updated = await leadsApi.addNote(selectedLead._id || selectedLead.id || '', newNote.trim());
      setSelectedLead(updated);
      setLeads((prev) => prev.map((l) => (l._id === updated._id ? updated : l)));
      setNewNote('');
      toast.success('Note attached to timeline.');
    } catch {
      toast.error('Failed to add note.');
    } finally {
      setIsAddingNote(false);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!window.confirm('Are you sure you want to remove this lead record?')) return;
    try {
      await leadsApi.delete(leadId);
      setLeads((prev) => prev.filter((l) => l._id !== leadId && l.id !== leadId));
      if (selectedLead && (selectedLead._id === leadId || selectedLead.id === leadId)) {
        setSelectedLead(null);
      }
      toast.success('Lead removed.');
    } catch {
      toast.error('Failed to delete lead.');
    }
  };

  const handleExportCSV = async () => {
    try {
      await leadsApi.exportCSV();
      toast.success('Exporting leads CSV dossier...');
    } catch {
      toast.error('Export failed.');
    }
  };

  return (
    <div className="space-y-8">
      <AdminHeader title="Leads & Enquiry CRM" />

      {/* Action Controls Bar */}
      <div className="bg-white p-4 rounded-sm border border-stone-200 shadow-xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, email, city..."
              className="w-full pl-9 pr-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none focus:border-stone-800"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="site_visit">Site Visit</option>
            <option value="proposal">Proposal</option>
            <option value="won">Won</option>
            <option value="lost">Lost</option>
          </select>

          {/* Source Filter */}
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none"
          >
            <option value="all">All Sources</option>
            <option value="contact_form">Contact Form</option>
            <option value="estimator">Cost Estimator</option>
            <option value="ai_studio">AI Studio</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
        </div>

        <button
          onClick={handleExportCSV}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-stone-900 text-white rounded-xs text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Leads Table */}
      <div className="bg-white rounded-sm border border-stone-200 shadow-xs overflow-hidden">
        {isLoading ? (
          <div className="py-24 flex flex-col items-center justify-center text-stone-500 gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#A58B68]" />
            <span className="text-xs uppercase tracking-widest font-mono">Loading leads...</span>
          </div>
        ) : leads.length === 0 ? (
          <div className="py-20 text-center text-stone-500 text-xs">
            No leads match the specified criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Contact Info</th>
                  <th className="p-4">Discipline & Location</th>
                  <th className="p-4">Budget / Area</th>
                  <th className="p-4">Source & UTM</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {leads.map((lead) => (
                  <tr
                    key={lead._id || lead.id}
                    onClick={() => setSelectedLead(lead)}
                    className="hover:bg-stone-50/80 transition-colors cursor-pointer"
                  >
                    <td className="p-4">
                      <div className="font-semibold text-stone-900 text-sm">{lead.name}</div>
                      <div className="text-stone-500 font-mono text-[11px]">{lead.email}</div>
                      <div className="text-stone-500 text-[11px]">{lead.phone}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-stone-900">{lead.projectType || 'General'}</div>
                      <div className="text-stone-500 text-[11px]">{lead.location || 'N/A'}</div>
                    </td>
                    <td className="p-4">
                      <div>{lead.budget || 'Custom'}</div>
                      {lead.area && <div className="text-stone-500 text-[11px]">{lead.area} sq.ft</div>}
                    </td>
                    <td className="p-4">
                      <span className="px-2 py-0.5 bg-stone-100 border border-stone-200 rounded-xs text-[10px] uppercase font-mono">
                        {lead.source}
                      </span>
                      {lead.utm?.utm_source && (
                        <div className="text-[10px] text-stone-400 mt-1">
                          utm: {lead.utm.utm_source}
                        </div>
                      )}
                    </td>
                    <td className="p-4">
                      <LeadStatusBadge status={lead.status} />
                    </td>
                    <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead._id || lead.id || '', e.target.value as any)}
                        className="px-2 py-1 bg-white border border-stone-300 rounded-xs text-xs focus:outline-none mr-2 cursor-pointer"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="site_visit">Site Visit</option>
                        <option value="proposal">Proposal</option>
                        <option value="won">Won</option>
                        <option value="lost">Lost</option>
                      </select>
                      <button
                        onClick={() => handleDeleteLead(lead._id || lead.id || '')}
                        className="p-1 text-stone-400 hover:text-rose-700 transition-colors"
                        title="Delete Lead"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Lead Detail Modal Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-end">
          <div className="w-full max-w-xl bg-white h-full shadow-2xl overflow-y-auto p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-[#A58B68] font-semibold">
                    Lead Dossier
                  </span>
                  <h3 className="font-serif text-2xl text-stone-900 font-semibold">{selectedLead.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedLead(null)}
                  className="p-2 rounded-full hover:bg-stone-100 text-stone-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status Selector */}
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase font-semibold text-stone-500">Pipeline Status:</span>
                <select
                  value={selectedLead.status}
                  onChange={(e) => handleStatusChange(selectedLead._id || selectedLead.id || '', e.target.value as any)}
                  className="px-3 py-1.5 bg-stone-50 border border-stone-300 rounded-xs text-xs font-semibold"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="site_visit">Site Visit</option>
                  <option value="proposal">Proposal</option>
                  <option value="won">Won</option>
                  <option value="lost">Lost</option>
                </select>
              </div>

              {/* Contact Information */}
              <div className="bg-stone-50 p-4 rounded-sm border border-stone-200 space-y-2 text-xs">
                <div>
                  <span className="text-stone-500">Email:</span>{' '}
                  <a href={`mailto:${selectedLead.email}`} className="font-semibold text-stone-900 hover:underline">
                    {selectedLead.email}
                  </a>
                </div>
                <div>
                  <span className="text-stone-500">Phone:</span>{' '}
                  <a href={`tel:${selectedLead.phone}`} className="font-semibold text-stone-900 hover:underline">
                    {selectedLead.phone}
                  </a>
                </div>
                <div>
                  <span className="text-stone-500">Location:</span>{' '}
                  <span className="font-semibold text-stone-900">{selectedLead.location || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-stone-500">Project Type:</span>{' '}
                  <span className="font-semibold text-stone-900">{selectedLead.projectType || 'General'}</span>
                </div>
                <div>
                  <span className="text-stone-500">Budget:</span>{' '}
                  <span className="font-semibold text-stone-900">{selectedLead.budget || 'Custom'}</span>
                </div>
              </div>

              {/* Message */}
              {selectedLead.message && (
                <div>
                  <h4 className="text-xs uppercase font-semibold text-stone-500 mb-1">Client Message:</h4>
                  <p className="text-xs text-stone-800 bg-stone-50 p-3 rounded-sm border border-stone-200 leading-relaxed">
                    {selectedLead.message}
                  </p>
                </div>
              )}

              {/* Estimator Details (if source was estimator) */}
              {selectedLead.estimatorDetails && (
                <div className="bg-stone-100 p-4 rounded-sm border border-stone-300 space-y-2 text-xs">
                  <h4 className="font-semibold uppercase tracking-wider text-stone-800">Estimator Formulation:</h4>
                  <div>
                    Tier: <strong>{selectedLead.estimatorDetails.designPreference}</strong> | Area:{' '}
                    <strong>{selectedLead.estimatorDetails.area} sq.ft</strong>
                  </div>
                  <div>
                    Range: ${selectedLead.estimatorDetails.estimatedCostRange.min.toLocaleString()} - $
                    {selectedLead.estimatorDetails.estimatedCostRange.max.toLocaleString()}
                  </div>
                </div>
              )}

              {/* Notes Timeline */}
              <div className="space-y-3 pt-4 border-t border-stone-200">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-stone-800">
                  Internal Notes & Timeline
                </h4>

                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {selectedLead.notes && selectedLead.notes.length > 0 ? (
                    selectedLead.notes.map((n, i) => (
                      <div key={i} className="bg-stone-50 p-2.5 rounded-xs text-xs border border-stone-200">
                        <div className="flex justify-between text-[10px] text-stone-500 mb-1 font-mono">
                          <span>{n.author}</span>
                          <span>{new Date(n.createdAt).toLocaleDateString()}</span>
                        </div>
                        <p className="text-stone-800">{n.note}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-stone-400 italic">No notes added yet.</p>
                  )}
                </div>

                <form onSubmit={handleAddNote} className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add internal staff note..."
                    className="flex-1 px-3 py-2 bg-stone-50 border border-stone-300 rounded-xs text-xs focus:outline-none focus:border-stone-800"
                  />
                  <button
                    type="submit"
                    disabled={isAddingNote || !newNote.trim()}
                    className="px-3 py-2 bg-stone-900 text-white rounded-xs text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 disabled:opacity-50"
                  >
                    Add
                  </button>
                </form>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200 flex justify-end">
              <Button variant="outline" size="sm" onClick={() => setSelectedLead(null)}>
                Close Dossier
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

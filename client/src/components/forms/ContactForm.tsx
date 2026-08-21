import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { leadsApi } from '../../api/leads.api';
import { consultationsApi } from '../../api/consultations.api';
import { useToast } from '../../context/ToastContext';
import { useUTM } from '../../hooks/useUTM';
import { Button } from '../ui/Button';
import { CheckCircle2, ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { analytics } from '../../utils/analytics';

const contactFormSchema = z.object({
  name: z.string().min(2, 'Please provide your full name'),
  phone: z.string().min(6, 'Please provide a valid phone number'),
  email: z.string().email('Please provide a valid email address'),
  projectType: z.string().min(1, 'Please select a project type'),
  location: z.string().min(2, 'Please indicate your project city/location'),
  area: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export const ContactForm: React.FC = () => {
  const toast = useToast();
  const utm = useUTM();
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | undefined>();

  // Consultation booking state after lead is submitted
  const [showConsultationModal, setShowConsultationModal] = useState(false);
  const [consultationDate, setConsultationDate] = useState('');
  const [consultationTime, setConsultationTime] = useState('11:00 AM');
  const [consultationType, setConsultationType] = useState<any>('Virtual Consultation');
  const [isBookingConsultation, setIsBookingConsultation] = useState(false);
  const [consultationConfirmed, setConsultationConfirmed] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    getValues,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      projectType: 'Residential Architecture & Interior',
      budget: '$150,000 - $300,000',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      analytics.track('lead_started', { projectType: data.projectType });

      const res = await leadsApi.create({
        name: data.name,
        phone: data.phone,
        email: data.email,
        projectType: data.projectType,
        location: data.location,
        area: data.area ? parseFloat(data.area) : undefined,
        budget: data.budget,
        message: data.message,
        source: 'contact_form',
        utm,
      });

      setSubmittedLeadId(res.data?._id || res.data?.id);
      setIsSuccess(true);
      analytics.track('lead_submitted', {
        projectType: data.projectType,
        location: data.location,
      });

      toast.success('Your project enquiry has been submitted. Our design team will review your brief.');
    } catch (err: any) {
      toast.error(err.message || 'Unable to submit enquiry. Please verify your details.');
    }
  };

  const handleBookConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultationDate) {
      toast.error('Please select a preferred date for your consultation.');
      return;
    }

    setIsBookingConsultation(true);
    const formVals = getValues();
    try {
      await consultationsApi.request({
        leadId: submittedLeadId,
        name: formVals.name,
        email: formVals.email,
        phone: formVals.phone,
        preferredDate: consultationDate,
        preferredTime: consultationTime,
        consultationType,
        projectBrief: formVals.message,
      });

      setConsultationConfirmed(true);
      analytics.track('consultation_requested', { consultationType });
      toast.success('Design consultation confirmed! Calendar details sent to your email.');
    } catch (err: any) {
      toast.error(err.message || 'Failed to schedule consultation.');
    } finally {
      setIsBookingConsultation(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-[#EBE7DF]/80 border border-[#171717]/10 p-8 md:p-12 rounded-sm text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-[#171717] text-[#A58B68] flex items-center justify-center mx-auto shadow-md">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <h3 className="font-serif text-3xl text-[#171717] uppercase">
          Enquiry Received
        </h3>

        <p className="text-sm text-[#6B675F] max-w-md mx-auto leading-relaxed">
          Thank you for reaching out to Habique. A senior architectural partner is reviewing your brief and will contact you within 24 business hours.
        </p>

        {/* Immediate Consultation Booking Card */}
        {!consultationConfirmed ? (
          <div className="mt-8 pt-8 border-t border-[#171717]/10 max-w-lg mx-auto bg-[#F4F1EB] p-6 rounded-sm text-left">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#8E7554] mb-2">
              <Calendar className="w-4 h-4" /> Next Step
            </div>
            <h4 className="font-serif text-xl text-[#171717] mb-2">
              Schedule Your Creative Discovery Session
            </h4>
            <p className="text-xs text-[#6B675F] mb-4">
              Select your preferred appointment date for a 1-on-1 virtual or studio consultation.
            </p>

            <form onSubmit={handleBookConsultation} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-semibold text-[#171717] mb-1">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={consultationDate}
                    onChange={(e) => setConsultationDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-3 py-2 bg-white border border-[#171717]/20 rounded-sm text-xs focus:outline-none focus:border-[#171717]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-semibold text-[#171717] mb-1">
                    Preferred Time Slot *
                  </label>
                  <select
                    value={consultationTime}
                    onChange={(e) => setConsultationTime(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#171717]/20 rounded-sm text-xs focus:outline-none focus:border-[#171717]"
                  >
                    <option>10:00 AM - 11:00 AM</option>
                    <option>11:30 AM - 12:30 PM</option>
                    <option>02:00 PM - 03:00 PM</option>
                    <option>04:00 PM - 05:00 PM</option>
                    <option>05:30 PM - 06:30 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-semibold text-[#171717] mb-1">
                  Format
                </label>
                <select
                  value={consultationType}
                  onChange={(e) => setConsultationType(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#171717]/20 rounded-sm text-xs focus:outline-none focus:border-[#171717]"
                >
                  <option>Virtual Consultation (Video Conference)</option>
                  <option>Studio Meeting (In-Person)</option>
                  <option>On-Site Property Evaluation</option>
                </select>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  isLoading={isBookingConsultation}
                  className="w-full"
                  icon={<Calendar className="w-3.5 h-3.5" />}
                >
                  Confirm Consultation Slot
                </Button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-4 bg-emerald-900/10 border border-emerald-800/20 text-emerald-950 rounded-sm text-xs">
            <span className="font-semibold">✓ Consultation Scheduled:</span> We look forward to meeting you on{' '}
            <strong>{consultationDate}</strong> at <strong>{consultationTime}</strong>.
          </div>
        )}

        <div className="pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setIsSuccess(false);
              setConsultationConfirmed(false);
              reset();
            }}
          >
            Submit Another Project Brief
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-[#EBE7DF]/70 border border-[#171717]/10 p-6 sm:p-10 rounded-sm shadow-sm space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
            Your Full Name *
          </label>
          <input
            {...register('name')}
            type="text"
            placeholder="e.g. Julian Montgomery"
            className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
          />
          {errors.name && <p className="text-xs text-rose-700 mt-1">{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
            Phone Number *
          </label>
          <input
            {...register('phone')}
            type="tel"
            placeholder="+1 (555) 000-0000"
            className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
          />
          {errors.phone && <p className="text-xs text-rose-700 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Email */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
            Email Address *
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="name@domain.com"
            className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
          />
          {errors.email && <p className="text-xs text-rose-700 mt-1">{errors.email.message}</p>}
        </div>

        {/* Project Type */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
            Project Discipline *
          </label>
          <select
            {...register('projectType')}
            className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
          >
            <option>Residential Architecture & Interior</option>
            <option>Independent Villa Design</option>
            <option>Luxury Apartment / Penthouse</option>
            <option>Turnkey Fit-Out & Execution</option>
            <option>Heritage Manor Renovation</option>
            <option>Commercial Flagship / Atelier</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {/* Location */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
            Location / City *
          </label>
          <input
            {...register('location')}
            type="text"
            placeholder="e.g. San Francisco, CA"
            className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
          />
          {errors.location && <p className="text-xs text-rose-700 mt-1">{errors.location.message}</p>}
        </div>

        {/* Area */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
            Approx Area (sq.ft)
          </label>
          <input
            {...register('area')}
            type="number"
            placeholder="e.g. 3500"
            className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
          />
        </div>

        {/* Budget */}
        <div>
          <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
            Estimated Budget
          </label>
          <select
            {...register('budget')}
            className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
          >
            <option>$75,000 – $150,000</option>
            <option>$150,000 – $300,000</option>
            <option>$300,000 – $600,000</option>
            <option>$600,000 – $1,200,000</option>
            <option>$1,200,000+</option>
          </select>
        </div>
      </div>

      {/* Message / Brief */}
      <div>
        <label className="block text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2">
          Project Vision & Requirements
        </label>
        <textarea
          {...register('message')}
          rows={4}
          placeholder="Tell us about the property condition, architectural preferences, target completion date, and specific functional requirements..."
          className="w-full px-4 py-3.5 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717] resize-none"
        />
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          isLoading={isSubmitting}
          size="lg"
          variant="primary"
          className="w-full py-4"
          icon={<ArrowRight className="w-4 h-4" />}
        >
          Submit Project Brief
        </Button>
      </div>
    </form>
  );
};

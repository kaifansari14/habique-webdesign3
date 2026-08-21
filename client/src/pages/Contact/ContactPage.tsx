import React, { useEffect, useState } from 'react';
import { ContactForm } from '../../components/forms/ContactForm';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { useSettings } from '../../context/SettingsContext';
import { faqsApi } from '../../api/faqs.api';
import { IFAQ } from '@habique/shared';
import { MapPin, Phone, Mail, Clock, MessageSquare, ChevronDown } from 'lucide-react';
import { updatePageSEO } from '../../utils/seo';

export const ContactPage: React.FC = () => {
  const { settings } = useSettings();
  const [faqs, setFaqs] = useState<IFAQ[]>([]);
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  useEffect(() => {
    updatePageSEO({
      title: 'Contact Studio & Book Consultation',
      description: 'Connect with Habique design directors to discuss residential architecture, villa design, or turnkey interior execution.',
    });

    const fetchFaqs = async () => {
      try {
        const data = await faqsApi.getAll();
        setFaqs(data);
      } catch (err) {
        console.error('Failed to load FAQs:', err);
      }
    };

    fetchFaqs();
  }, []);

  const cleanNumber = (settings.whatsapp || '+1234567890').replace(/[^0-9+]/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber.replace('+', '')}?text=${encodeURIComponent(
    "Hi Habique, I'd like to discuss an interior/architecture project."
  )}`;

  return (
    <div className="pt-32 pb-24 px-6 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        eyebrow="Direct Studio Dialogue"
        title="Initiate Your Project Commission"
        subtitle="Submit your project brief below or connect directly with our design directors for a preliminary consultation."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
        {/* Left Column: Contact Form (7 cols) */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        {/* Right Column: Studio Information & Direct Channels (5 cols) */}
        <div className="lg:col-span-5 space-y-8">
          {/* Studio Contact Card */}
          <div className="bg-[#EBE7DF]/70 border border-[#171717]/10 p-8 rounded-sm space-y-6">
            <h3 className="font-serif text-2xl text-[#171717]">
              Habique Design Studio
            </h3>

            <div className="space-y-4 text-xs sm:text-sm text-[#171717]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#A58B68] shrink-0 mt-0.5" />
                <span>
                  {settings.address || '742 Evergreen Terrace, Suite 400'}
                  <br />
                  {settings.city || 'San Francisco, CA 94103'}, {settings.country || 'USA'}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#A58B68] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-[#A58B68] transition-colors font-medium">
                  {settings.phone}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#A58B68] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#A58B68] transition-colors font-medium">
                  {settings.email}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#A58B68] shrink-0" />
                <span>Monday – Friday: 09:00 AM – 06:00 PM PST</span>
              </div>
            </div>

            {/* Direct WhatsApp CTA Button */}
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#171717] text-[#F4F1EB] hover:bg-[#A58B68] text-xs uppercase tracking-wider font-semibold rounded-sm transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-[#A58B68]" />
                <span>Instant WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          {/* Consultation Note */}
          <div className="bg-[#171717] text-[#F4F1EB] p-8 rounded-sm border border-white/10 space-y-3">
            <span className="text-[10px] uppercase tracking-widest text-[#A58B68] font-semibold">
              Advisory Protocol
            </span>
            <h4 className="font-serif text-xl text-[#F4F1EB]">
              Confidentiality & Commission Scope
            </h4>
            <p className="text-xs text-stone-300 leading-relaxed">
              All architectural blueprints, preliminary drawings, and private residence details shared with Habique are held under strict non-disclosure terms.
            </p>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions Accordion */}
      {faqs.length > 0 && (
        <div className="border-t border-[#171717]/10 pt-20 max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs uppercase tracking-widest text-[#A58B68] font-semibold">
              Common Queries
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#171717] mt-1">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq._id;
              return (
                <div
                  key={faq._id}
                  className="bg-[#EBE7DF]/50 border border-[#171717]/8 rounded-sm overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? null : faq._id || '')}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <span className="font-serif text-lg sm:text-xl text-[#171717]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#A58B68] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#6B675F] leading-relaxed border-t border-[#171717]/5 pt-4">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

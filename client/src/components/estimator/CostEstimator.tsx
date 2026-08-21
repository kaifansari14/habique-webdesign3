import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { ArrowRight, ArrowLeft, Check, Sparkles, Building2, Home, Compass, Calculator, Info } from 'lucide-react';
import { Button } from '../ui/Button';
import { leadsApi } from '../../api/leads.api';
import { useToast } from '../../context/ToastContext';
import { useUTM } from '../../hooks/useUTM';
import { formatCurrency } from '../../utils/currency';
import { analytics } from '../../utils/analytics';

const PROPERTY_TYPES = [
  { id: '1 BHK', label: '1 BHK Apartment', typicalArea: 650, icon: Home },
  { id: '2 BHK', label: '2 BHK Apartment', typicalArea: 1100, icon: Home },
  { id: '3 BHK', label: '3 BHK Residence', typicalArea: 1750, icon: Home },
  { id: 'Villa', label: 'Independent Villa / Estate', typicalArea: 3800, icon: Building2 },
  { id: 'Penthouse', label: 'Luxury Penthouse', typicalArea: 2800, icon: Building2 },
  { id: 'Office', label: 'Commercial Studio / Office', typicalArea: 2200, icon: Compass },
];

const DESIGN_PREFERENCES = [
  {
    id: 'Essential',
    title: 'Essential Architectural',
    ratePerSqFt: 65, // USD per sq ft indicative baseline
    description: 'Clean spatial zoning, durable standard finishes, streamlined modular millwork, and balanced lighting.',
    highlights: ['Standard Engineered Oak', 'Concealed LED Warm Lighting', 'Matte Paint Finishes', 'Essential Joinery'],
  },
  {
    id: 'Premium',
    title: 'Premium Habique Signature',
    ratePerSqFt: 115,
    description: 'Bespoke custom cabinetry, fluted lime plaster, premium natural stones, and multi-tier ambient illumination.',
    highlights: ['Natural Italian Travertine', 'Custom Smoked Walnut Millwork', 'Fluted Plaster Accents', 'Integrated Smart Controls'],
  },
  {
    id: 'Luxury',
    title: 'Haute Luxury & Turnkey Estate',
    ratePerSqFt: 185,
    description: 'Full architectural customization, monolithic exotic marble slabs, artisanal brass metalwork, and museum-grade detailing.',
    highlights: ['Calacatta Viola Monoliths', 'Hand-Crafted Raw Brass Trims', 'Acoustic Suede Walls', 'Zero-Snag Turnkey Handover'],
  },
];

export const CostEstimator: React.FC = () => {
  const toast = useToast();
  const utm = useUTM();

  const [step, setStep] = useState<number>(1);
  const [propertyType, setPropertyType] = useState<string>('3 BHK');
  const [area, setArea] = useState<number>(1750);
  const [preference, setPreference] = useState<string>('Premium');
  const [city, setCity] = useState<string>('San Francisco');
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: '',
    email: '',
    timeline: '3 - 6 Months',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Calculation formulas
  const selectedPrefObj = DESIGN_PREFERENCES.find((p) => p.id === preference) || DESIGN_PREFERENCES[1];
  const baseCost = area * selectedPrefObj.ratePerSqFt;
  const minCost = Math.round(baseCost * 0.9);
  const maxCost = Math.round(baseCost * 1.15);

  const breakdown = {
    civil: Math.round(baseCost * 0.18),
    woodwork: Math.round(baseCost * 0.34),
    electrical: Math.round(baseCost * 0.14),
    finishes: Math.round(baseCost * 0.16),
    furniture: Math.round(baseCost * 0.12),
    designFee: Math.round(baseCost * 0.06),
  };

  const handlePropertyTypeSelect = (typeId: string) => {
    setPropertyType(typeId);
    const matched = PROPERTY_TYPES.find((p) => p.id === typeId);
    if (matched) {
      setArea(matched.typicalArea);
    }
  };

  const nextStep = () => {
    if (step === 1) {
      analytics.track('estimator_started', { propertyType });
    }
    setStep((prev) => Math.min(prev + 1, 6));
  };

  const prevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmitEstimate = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!contactInfo.name || !contactInfo.phone || !contactInfo.email) {
      toast.error('Please enter your name, phone number, and email to view your breakdown.');
      return;
    }

    setIsSubmitting(true);
    try {
      await leadsApi.create({
        name: contactInfo.name,
        phone: contactInfo.phone,
        email: contactInfo.email,
        projectType: `${propertyType} (${preference} Tier)`,
        location: city,
        area,
        budget: `${formatCurrency(minCost)} - ${formatCurrency(maxCost)}`,
        message: contactInfo.message || `Calculated project cost estimate for ${propertyType} in ${city}.`,
        source: 'estimator',
        utm,
        estimatorDetails: {
          propertyType,
          area,
          designPreference: preference,
          city,
          estimatedCostRange: { min: minCost, max: maxCost },
          breakdown,
        },
      });

      setIsSubmitted(true);
      setStep(6);
      analytics.track('estimator_completed', {
        propertyType,
        area,
        preference,
        city,
        estimatedMin: minCost,
        estimatedMax: maxCost,
      });

      // Fire celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#A58B68', '#171717', '#C4BFB6'],
      });

      toast.success('Your estimate has been compiled and saved! Our design director has received a copy.');
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit estimate. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#EBE7DF]/70 border border-[#171717]/10 rounded-sm p-6 sm:p-10 md:p-14 shadow-sm max-w-4xl mx-auto">
      {/* Progress Header */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#6B675F] mb-3 font-mono">
          <span>Step 0{step} of 06</span>
          <span className="text-[#A58B68] font-semibold">
            {step === 1 && 'Property Classification'}
            {step === 2 && 'Floor Area Dimension'}
            {step === 3 && 'Aesthetic Tier'}
            {step === 4 && 'Project Location'}
            {step === 5 && 'Contact Verification'}
            {step === 6 && 'Cost Formulation'}
          </span>
        </div>
        <div className="w-full h-1 bg-[#171717]/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#171717] transition-all duration-500 ease-out"
            style={{ width: `${(step / 6) * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 1: PROPERTY TYPE */}
        {step === 1 && (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="font-serif text-2xl md:text-3xl text-[#171717]">
              What type of space are you planning to design?
            </h3>
            <p className="text-sm text-[#6B675F]">
              Select the architectural classification that best matches your space.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              {PROPERTY_TYPES.map((type) => {
                const isSelected = propertyType === type.id;
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => handlePropertyTypeSelect(type.id)}
                    className={`p-5 text-left rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between h-32 ${
                      isSelected
                        ? 'bg-[#171717] text-[#F4F1EB] border-[#171717] shadow-md'
                        : 'bg-[#F4F1EB] text-[#171717] border-[#171717]/15 hover:border-[#A58B68]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Icon className={`w-5 h-5 ${isSelected ? 'text-[#A58B68]' : 'text-[#6B675F]'}`} />
                      {isSelected && <Check className="w-4 h-4 text-[#A58B68]" />}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{type.label}</div>
                      <div className={`text-xs mt-0.5 ${isSelected ? 'text-stone-300' : 'text-[#6B675F]'}`}>
                        Avg. ~{type.typicalArea} sq.ft
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-6 flex justify-end">
              <Button onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
                Continue to Area
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: AREA SLIDER */}
        {step === 2 && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#171717]">
                What is the approximate carpet or built-up area?
              </h3>
              <p className="text-sm text-[#6B675F] mt-1">
                Drag the slider or enter the precise square footage.
              </p>
            </div>

            <div className="bg-[#F4F1EB] p-8 rounded-sm border border-[#171717]/10 text-center">
              <div className="font-serif text-5xl md:text-6xl text-[#171717] mb-2 font-light">
                {area.toLocaleString()}{' '}
                <span className="text-xl font-sans text-[#6B675F] font-normal uppercase tracking-widest">
                  sq.ft
                </span>
              </div>
              <p className="text-xs text-[#6B675F]">
                (~{Math.round(area * 0.0929)} square meters)
              </p>

              <div className="mt-8 max-w-md mx-auto">
                <input
                  type="range"
                  min="300"
                  max="15000"
                  step="50"
                  value={area}
                  onChange={(e) => setArea(parseInt(e.target.value, 10))}
                  className="w-full h-2 bg-stone-300 rounded-lg appearance-none cursor-pointer accent-[#171717]"
                />
                <div className="flex justify-between text-[11px] font-mono text-[#6B675F] mt-2">
                  <span>300 sq.ft</span>
                  <span>7,500 sq.ft</span>
                  <span>15,000+ sq.ft</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={prevStep} icon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
                Design Preference
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: DESIGN PREFERENCE */}
        {step === 3 && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#171717]">
                Select your architectural specification tier
              </h3>
              <p className="text-sm text-[#6B675F] mt-1">
                Each tier includes our design management and quality checks with varying finishes and material grades.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {DESIGN_PREFERENCES.map((pref) => {
                const isSelected = preference === pref.id;
                return (
                  <div
                    key={pref.id}
                    onClick={() => setPreference(pref.id)}
                    className={`p-6 rounded-sm border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-[#171717] text-[#F4F1EB] border-[#171717] ring-2 ring-[#A58B68]'
                        : 'bg-[#F4F1EB] text-[#171717] border-[#171717]/15 hover:border-[#A58B68]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`text-[10px] uppercase tracking-widest font-semibold ${isSelected ? 'text-[#A58B68]' : 'text-[#8E7554]'}`}>
                          {pref.id}
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-[#A58B68]" />}
                      </div>

                      <h4 className="font-serif text-xl mb-2">{pref.title}</h4>
                      <p className={`text-xs leading-relaxed mb-4 ${isSelected ? 'text-stone-300' : 'text-[#6B675F]'}`}>
                        {pref.description}
                      </p>

                      <ul className="space-y-1.5 border-t border-[#171717]/10 pt-3">
                        {pref.highlights.map((h, i) => (
                          <li key={i} className={`text-[11px] flex items-center gap-1.5 ${isSelected ? 'text-stone-300' : 'text-[#171717]'}`}>
                            <span className="text-[#A58B68]">•</span> {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-6">
              <Button variant="outline" onClick={prevStep} icon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
                Select City
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: CITY & TIMELINE */}
        {step === 4 && (
          <motion.div
            key="step-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#171717]">
                Where is the project located?
              </h3>
              <p className="text-sm text-[#6B675F] mt-1">
                Regional material sourcing and logistical parameters influence execution benchmarks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                'San Francisco Bay Area',
                'New York City',
                'Los Angeles',
                'London, UK',
                'Dubai / UAE',
                'Other Regional Hub',
              ].map((loc) => {
                const isSelected = city === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setCity(loc)}
                    className={`p-4 text-left rounded-sm border transition-all cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#171717] text-[#F4F1EB] border-[#171717]'
                        : 'bg-[#F4F1EB] text-[#171717] border-[#171717]/15 hover:border-[#A58B68]'
                    }`}
                  >
                    <span className="text-sm font-medium">{loc}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#A58B68]" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-6">
              <Button variant="outline" onClick={prevStep} icon={<ArrowLeft className="w-4 h-4" />}>
                Back
              </Button>
              <Button onClick={nextStep} icon={<ArrowRight className="w-4 h-4" />}>
                View Estimate
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 5: CONTACT DETAILS */}
        {step === 5 && (
          <motion.div
            key="step-5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-[#171717]">
                Where should we send your full estimation dossier?
              </h3>
              <p className="text-sm text-[#6B675F] mt-1">
                Enter your details to generate your indicative financial estimate breakdown.
              </p>
            </div>

            <form onSubmit={handleSubmitEstimate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#171717] mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactInfo.name}
                    onChange={(e) => setContactInfo({ ...contactInfo, name: e.target.value })}
                    placeholder="e.g. Eleanor Vance"
                    className="w-full px-4 py-3 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-widest text-[#171717] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({ ...contactInfo, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-[#171717] mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={contactInfo.email}
                  onChange={(e) => setContactInfo({ ...contactInfo, email: e.target.value })}
                  placeholder="name@domain.com"
                  className="w-full px-4 py-3 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-widest text-[#171717] mb-1">
                  Expected Timeline
                </label>
                <select
                  value={contactInfo.timeline}
                  onChange={(e) => setContactInfo({ ...contactInfo, timeline: e.target.value })}
                  className="w-full px-4 py-3 bg-[#F4F1EB] border border-[#171717]/20 rounded-sm text-sm focus:outline-none focus:border-[#171717]"
                >
                  <option>Immediate (Within 1 Month)</option>
                  <option>3 - 6 Months</option>
                  <option>6 - 12 Months</option>
                  <option>Planning Phase / 2026-2027</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-6">
                <Button type="button" variant="outline" onClick={prevStep} icon={<ArrowLeft className="w-4 h-4" />}>
                  Back
                </Button>
                <Button type="submit" isLoading={isSubmitting} icon={<Sparkles className="w-4 h-4 text-[#A58B68]" />}>
                  Compile & Reveal Estimate
                </Button>
              </div>
            </form>
          </motion.div>
        )}

        {/* STEP 6: RESULTS BREAKDOWN */}
        {step === 6 && (
          <motion.div
            key="step-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#A58B68]/15 text-[#8E7554] text-xs font-semibold uppercase tracking-widest rounded-sm mb-3">
                <Sparkles className="w-3.5 h-3.5" /> Indicative Budget Formulation
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#171717]">
                Estimated Project Cost Range
              </h3>
              <p className="text-xs uppercase tracking-widest text-[#6B675F] mt-1">
                {propertyType} • {area.toLocaleString()} sq.ft • {preference} Tier • {city}
              </p>
            </div>

            {/* Range Highlight Banner */}
            <div className="bg-[#171717] text-[#F4F1EB] p-8 rounded-sm text-center shadow-xl border border-white/10">
              <div className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#A58B68] font-light">
                {formatCurrency(minCost)} – {formatCurrency(maxCost)}
              </div>
              <p className="text-xs text-stone-400 mt-2 font-mono uppercase tracking-wider">
                Estimated turnkey architectural & interior investment
              </p>
            </div>

            {/* Itemized Breakdown Grid */}
            <div className="bg-[#F4F1EB] p-6 rounded-sm border border-[#171717]/10 space-y-4">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-[#171717] pb-2 border-b border-[#171717]/10">
                Itemized Discipline Breakdown
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between items-center py-1.5 border-b border-[#171717]/5">
                  <span className="text-[#6B675F]">Civil & Structural Modification</span>
                  <span className="font-semibold">{formatCurrency(breakdown.civil)}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-[#171717]/5">
                  <span className="text-[#6B675F]">Bespoke Millwork & Joinery</span>
                  <span className="font-semibold">{formatCurrency(breakdown.woodwork)}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-[#171717]/5">
                  <span className="text-[#6B675F]">Lighting & Electrical MEP</span>
                  <span className="font-semibold">{formatCurrency(breakdown.electrical)}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-[#171717]/5">
                  <span className="text-[#6B675F]">Plaster, Paint & Masonry Slabs</span>
                  <span className="font-semibold">{formatCurrency(breakdown.finishes)}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-[#171717]/5">
                  <span className="text-[#6B675F]">Loose Furniture & Curation</span>
                  <span className="font-semibold">{formatCurrency(breakdown.furniture)}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-[#171717]/5">
                  <span className="text-[#6B675F]">Architectural & Project Management</span>
                  <span className="font-semibold">{formatCurrency(breakdown.designFee)}</span>
                </div>
              </div>
            </div>

            {/* Mandatory Specification Disclaimer */}
            <div className="flex items-start gap-3 p-4 bg-[#EBE7DF] rounded-sm text-xs text-[#6B675F] leading-relaxed border border-[#171717]/5">
              <Info className="w-4 h-4 text-[#A58B68] shrink-0 mt-0.5" />
              <span>
                <strong>Important Notice:</strong> This is an indicative estimate. Final pricing depends on site conditions, design scope, materials and execution requirements.
              </span>
            </div>

            {/* Consultation Action CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button to="/contact" variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                Book Consultation for this Scope
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setStep(1);
                  setIsSubmitted(false);
                }}
              >
                Recalculate Estimate
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

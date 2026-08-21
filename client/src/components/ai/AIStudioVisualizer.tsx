import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Sparkles, RefreshCw, ArrowRight, Wand2, Check, Layers, Palette, Home, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';
import { aiApi, GenerateConceptOutput } from '../../api/ai.api';
import { uploadsApi } from '../../api/uploads.api';
import { useToast } from '../../context/ToastContext';
import { analytics } from '../../utils/analytics';
import { AIRoomType, AIStyle, AIColourPreference } from '@habique/shared';

const ROOM_TYPES: AIRoomType[] = [
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Bathroom',
  'Office',
  'Dining Room',
  'Balcony / Terrace',
  'Other',
];

const STYLES: Array<{ id: AIStyle; label: string; desc: string; preview: string }> = [
  {
    id: 'Modern',
    label: 'Modern Organic',
    desc: 'Clean lines, expansive glazing, and natural timber elements.',
    preview: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'Minimal',
    label: 'Warm Minimalism',
    desc: 'Monolithic forms, lime plaster finishes, and essentialist furniture.',
    preview: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'Japandi',
    label: 'Japandi Harmony',
    desc: 'Wabi-sabi balance of raw wood, shoji textures, and quiet tranquility.',
    preview: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'Luxury',
    label: 'Haute Luxury',
    desc: 'Calacatta marble, brushed brass trims, and tailored velvet compositions.',
    preview: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'Contemporary',
    label: 'Contemporary Sculptural',
    desc: 'Curvilinear walls, bold architectural volumes, and gallery lighting.',
    preview: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'Industrial',
    label: 'Refined Industrial',
    desc: 'Exposed structural concrete, blackened steel, and rich cognac leathers.',
    preview: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'Classic',
    label: 'Modern Classic',
    desc: 'Timeless boiserie paneling, herringbone floors, and soft symmetry.',
    preview: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'Mediterranean',
    label: 'Coastal Mediterranean',
    desc: 'Sun-washed limestone, arched portals, and raw textural linen.',
    preview: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=400&auto=format&fit=crop',
  },
];

const COLOUR_PALETTES: Array<{ id: AIColourPreference; name: string; swatches: string[] }> = [
  {
    id: 'Warm Neutrals',
    name: 'Warm Neutrals',
    swatches: ['#EBE7DF', '#C4BFB6', '#8E7554', '#171717'],
  },
  {
    id: 'Earthy Ochre & Olive',
    name: 'Earthy Ochre & Olive',
    swatches: ['#D6C7B2', '#8F8B66', '#594A38', '#2B2B28'],
  },
  {
    id: 'Monochromatic Charcoal',
    name: 'Monochromatic Charcoal',
    swatches: ['#F5F5F5', '#A3A3A3', '#404040', '#171717'],
  },
  {
    id: 'Moody Walnut & Brass',
    name: 'Moody Walnut & Brass',
    swatches: ['#F2EBD9', '#A58B68', '#4A3728', '#1A1816'],
  },
  {
    id: 'Coastal Cream & Soft Blue',
    name: 'Coastal Cream & Blue',
    swatches: ['#FAF8F5', '#DCE5E7', '#8EA4AC', '#2C3A40'],
  },
  {
    id: 'Biophilic Sage & Stone',
    name: 'Biophilic Sage & Stone',
    swatches: ['#EAEBE4', '#A2B09B', '#6C7A68', '#242923'],
  },
];

export const AIStudioVisualizer: React.FC = () => {
  const toast = useToast();

  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [roomType, setRoomType] = useState<AIRoomType>('Living Room');
  const [style, setStyle] = useState<AIStyle>('Modern');
  const [colourPreference, setColourPreference] = useState<AIColourPreference>('Warm Neutrals');
  const [prompt, setPrompt] = useState<string>('');

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationResult, setGenerationResult] = useState<GenerateConceptOutput | null>(null);

  // Handle image upload from user device
  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    const file = e.target.files[0];

    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size exceeds 10MB. Please choose an optimized photo.');
      return;
    }

    setSelectedFile(file);
    const localPreview = URL.createObjectURL(file);
    setUploadedImageUrl(localPreview);

    // Upload to server
    try {
      const serverUrl = await uploadsApi.uploadImage(file);
      setUploadedImageUrl(serverUrl);
      toast.success('Room photograph uploaded successfully.');
    } catch {
      // Keep local blob preview if upload encounters server issue
    }
  };

  const handleGenerate = async () => {
    if (!uploadedImageUrl) {
      // Default sample room image for instant try
      const defaultSample =
        'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop';
      setUploadedImageUrl(defaultSample);
    }

    setIsGenerating(true);
    setGenerationResult(null);
    analytics.track('ai_started', { roomType, style, colourPreference });

    try {
      const result = await aiApi.generate({
        inputImage: uploadedImageUrl || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop',
        roomType,
        style,
        colourPreference,
        prompt: prompt.trim() || undefined,
      });

      setGenerationResult(result);
      analytics.track('ai_completed', { generationId: result.generationId, style, roomType });
      toast.success('AI spatial concept rendering completed.');
    } catch (err: any) {
      toast.error(err.message || 'Failed to render concept. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-12 max-w-6xl mx-auto">
      {/* Workflow Controls & Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Image Upload & Preview (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#EBE7DF]/70 border border-[#171717]/10 p-6 rounded-sm">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#171717] mb-4 flex items-center gap-2">
              <Upload className="w-4 h-4 text-[#A58B68]" /> 01. Room Photograph
            </h4>

            {uploadedImageUrl ? (
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#171717]/10 group">
                <img
                  src={uploadedImageUrl}
                  alt="Uploaded Room Preview"
                  className="w-full h-full object-cover"
                />
                <label className="absolute inset-0 bg-black/50 text-white flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs font-semibold uppercase tracking-wider gap-2">
                  <RefreshCw className="w-5 h-5" />
                  <span>Replace Photo</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center aspect-[4/3] border-2 border-dashed border-[#171717]/20 rounded-sm hover:border-[#A58B68] bg-[#F4F1EB] transition-colors cursor-pointer p-6 text-center group">
                <div className="w-12 h-12 rounded-full bg-[#171717]/5 flex items-center justify-center text-[#171717] mb-3 group-hover:scale-110 transition-transform">
                  <Upload className="w-5 h-5 text-[#A58B68]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#171717]">
                  Upload Existing Room Photo
                </span>
                <span className="text-[11px] text-[#6B675F] mt-1">
                  JPEG, PNG, WEBP up to 10MB
                </span>
                <span className="mt-4 px-3 py-1 bg-[#171717] text-[#F4F1EB] text-[10px] uppercase tracking-widest rounded-sm">
                  Browse Files
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="hidden"
                />
              </label>
            )}

            {!uploadedImageUrl && (
              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() =>
                    setUploadedImageUrl(
                      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop'
                    )
                  }
                  className="text-xs text-[#A58B68] hover:underline uppercase tracking-wider font-semibold cursor-pointer"
                >
                  Or click here to use a demo sample space
                </button>
              </div>
            )}
          </div>

          {/* Optional Creative Prompt */}
          <div className="bg-[#EBE7DF]/70 border border-[#171717]/10 p-6 rounded-sm">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#171717] mb-2 flex items-center gap-2">
              <Wand2 className="w-4 h-4 text-[#A58B68]" /> 05. Specific Instructions (Optional)
            </h4>
            <p className="text-xs text-[#6B675F] mb-3">
              Add focal preferences (e.g. &quot;fluted oak fireplace&quot;, &quot;recessed gallery spotlights&quot;, &quot;maximize window view&quot;).
            </p>
            <textarea
              rows={3}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Introduce a custom floating credenza and natural lime-wash plaster..."
              className="w-full p-3 bg-[#F4F1EB] border border-[#171717]/15 rounded-sm text-xs focus:outline-none focus:border-[#171717] resize-none"
            />
          </div>
        </div>

        {/* Right Column: Room Type, Style & Palette (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Room Type Selector */}
          <div className="bg-[#EBE7DF]/70 border border-[#171717]/10 p-6 rounded-sm">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#171717] mb-4 flex items-center gap-2">
              <Home className="w-4 h-4 text-[#A58B68]" /> 02. Select Room Classification
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {ROOM_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setRoomType(type)}
                  className={`py-2.5 px-3 text-xs uppercase tracking-wider rounded-sm border transition-all cursor-pointer text-center font-medium ${
                    roomType === type
                      ? 'bg-[#171717] text-[#F4F1EB] border-[#171717]'
                      : 'bg-[#F4F1EB] text-[#171717] border-[#171717]/10 hover:border-[#A58B68]'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Aesthetic Style Selector */}
          <div className="bg-[#EBE7DF]/70 border border-[#171717]/10 p-6 rounded-sm">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#171717] mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#A58B68]" /> 03. Aesthetic Direction
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {STYLES.map((s) => {
                const isSelected = style === s.id;
                return (
                  <div
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`relative rounded-sm overflow-hidden border cursor-pointer group transition-all ${
                      isSelected ? 'border-[#171717] ring-2 ring-[#A58B68]' : 'border-[#171717]/15'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-stone-900 relative">
                      <img
                        src={s.preview}
                        alt={s.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#A58B68] text-white flex items-center justify-center shadow">
                          <Check className="w-3 h-3" />
                        </div>
                      )}
                      <div className="absolute bottom-2 left-2 right-2">
                        <div className="text-[11px] font-semibold text-white leading-tight">
                          {s.label}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Colour Preference Selector */}
          <div className="bg-[#EBE7DF]/70 border border-[#171717]/10 p-6 rounded-sm">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#171717] mb-4 flex items-center gap-2">
              <Palette className="w-4 h-4 text-[#A58B68]" /> 04. Material Palette & Tone
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COLOUR_PALETTES.map((palette) => {
                const isSelected = colourPreference === palette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => setColourPreference(palette.id)}
                    className={`p-3 rounded-sm border flex items-center justify-between cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-[#171717] text-[#F4F1EB] border-[#171717]'
                        : 'bg-[#F4F1EB] text-[#171717] border-[#171717]/10 hover:border-[#A58B68]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex -space-x-1.5 overflow-hidden">
                        {palette.swatches.map((color, i) => (
                          <div
                            key={i}
                            className="w-4 h-4 rounded-full border border-black/10 shrink-0"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium">{palette.name}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 text-[#A58B68]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Generate Button */}
          <div className="pt-2">
            <Button
              onClick={handleGenerate}
              isLoading={isGenerating}
              size="lg"
              variant="primary"
              className="w-full py-4 text-sm"
              icon={<Sparkles className="w-5 h-5 text-[#A58B68]" />}
            >
              {isGenerating ? 'Rendering Volumetric Concept...' : 'Visualise Your Space (Generate Concept)'}
            </Button>
          </div>
        </div>
      </div>

      {/* GENERATION RESULTS SECTION */}
      <AnimatePresence>
        {generationResult && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="bg-[#171717] text-[#F4F1EB] rounded-sm p-8 sm:p-12 border border-white/10 shadow-2xl space-y-8"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#A58B68] font-semibold">
                  AI Concept Generated
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-[#F4F1EB] mt-1">
                  {style} {roomType} Vision
                </h3>
                <p className="text-xs text-stone-400 mt-1 font-mono">
                  Palette: {colourPreference}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button to="/contact" variant="accent" size="sm" icon={<ArrowRight className="w-4 h-4" />}>
                  Request Consultation For This Concept
                </Button>
              </div>
            </div>

            {/* Before / After Comparison Slider */}
            <div className="max-w-4xl mx-auto">
              <BeforeAfterSlider
                beforeImage={uploadedImageUrl}
                afterImage={generationResult.resultImage}
                beforeLabel="Original Space"
                afterLabel={`Habique ${style} Concept`}
              />
            </div>

            {/* Design Notes & Recommended Materials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              {/* Architectural Notes */}
              <div className="bg-[#21201E] p-6 rounded-sm border border-white/10">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] mb-4">
                  Spatial Zoning & Lighting Notes
                </h4>
                <ul className="space-y-2.5 text-xs text-stone-300 leading-relaxed">
                  {generationResult.designNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#A58B68] mt-0.5">•</span>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Materials */}
              <div className="bg-[#21201E] p-6 rounded-sm border border-white/10">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-[#A58B68] mb-4">
                  Recommended Tactile Materials
                </h4>
                <ul className="space-y-2.5 text-xs text-stone-300 leading-relaxed">
                  {generationResult.recommendedMaterials.map((mat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#A58B68]" />
                      <span>{mat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Consultation CTA Block */}
            <div className="p-6 bg-[#2A2927] rounded-sm text-center border border-white/10 max-w-2xl mx-auto space-y-4">
              <h4 className="font-serif text-2xl text-[#F4F1EB]">
                Ready to bring this concept into physical reality?
              </h4>
              <p className="text-xs text-stone-400 max-w-lg mx-auto leading-relaxed">
                Our architects and interior designers can translate this visualization into precise fabrication drawings, customized joinery, and turnkey execution.
              </p>
              <Button to="/contact" variant="accent" icon={<ArrowRight className="w-4 h-4" />}>
                Book Studio Consultation
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

"use client";

import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { SPACE_TYPES, NEIGHBORHOODS } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/supabase";
import { createListing, uploadListingPhoto } from "@/lib/listings";
import { useRouter } from "next/navigation";
import Link from "next/link";

const STEPS = ["Details", "Photos", "Pricing", "Availability", "Review"];

export default function ListYourSpacePage() {
  const { user, profile } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    description: "",
    space_type: "",
    neighborhood: "",
    address: "",
    capacity: "",
    square_feet: "",
    hourly_rate: "",
    min_hours: "4",
    daily_rate: "",
    cleaning_fee: "",
    security_deposit: "",
    features: [] as string[],
    rules: [] as string[],
    availability_type: "flexible",
    available_from: "",
    available_to: "",
  });

  const [newFeature, setNewFeature] = useState("");
  const [newRule, setNewRule] = useState("");
  const [photos, setPhotos] = useState<File[]>([]);

  const update = (field: string, value: string | string[]) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const addFeature = () => {
    if (newFeature.trim()) {
      update("features", [...form.features, newFeature.trim()]);
      setNewFeature("");
    }
  };

  const addRule = () => {
    if (newRule.trim()) {
      update("rules", [...form.rules, newRule.trim()]);
      setNewRule("");
    }
  };

  const handleSubmit = async () => {
    if (!user || !isSupabaseConfigured) return;
    setSubmitting(true);
    setError("");

    try {
      const listing = await createListing({
        host_id: user.id,
        title: form.title,
        description: form.description,
        space_type: form.space_type as never,
        neighborhood: form.neighborhood,
        address: form.address || null,
        capacity: parseInt(form.capacity),
        square_feet: form.square_feet ? parseInt(form.square_feet) : null,
        hourly_rate: Math.round(parseFloat(form.hourly_rate) * 100),
        min_hours: parseInt(form.min_hours),
        daily_rate: form.daily_rate ? Math.round(parseFloat(form.daily_rate) * 100) : null,
        cleaning_fee: form.cleaning_fee ? Math.round(parseFloat(form.cleaning_fee) * 100) : 0,
        security_deposit: form.security_deposit ? Math.round(parseFloat(form.security_deposit) * 100) : 0,
        features: form.features,
        rules: form.rules,
        availability_type: form.availability_type as never,
        available_from: form.available_from || null,
        available_to: form.available_to || null,
        status: "active",
      });

      // Upload photos
      for (const photo of photos) {
        await uploadListingPhoto(listing.id, photo);
      }

      router.push("/dashboard/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create listing");
    }
    setSubmitting(false);
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-normal text-navy mb-4 tracking-wide">List Your Space</h1>
        <p className="text-gray-500 font-sans mb-6">Sign in to start listing your property on PopVenue.</p>
        <Link href="/auth/" className="inline-flex px-8 py-3 bg-navy text-gold text-sm font-sans rounded tracking-wider hover:bg-navy-light transition-colors">
          SIGN IN TO GET STARTED
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-normal text-navy mb-2 tracking-wide">List Your Space</h1>
      <p className="text-sm text-gold-muted font-sans mb-8">Share your property with event planners and brands in Naples.</p>

      {/* Progress */}
      <div className="flex items-center gap-2 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <button
              onClick={() => i < step && setStep(i)}
              className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-sans font-semibold transition-colors ${
                i === step ? "bg-navy text-gold" : i < step ? "bg-gold-dark text-white" : "bg-gray-200 text-gray-400"
              }`}
            >
              {i < step ? "\u2713" : i + 1}
            </button>
            <span className={`text-xs font-sans hidden sm:block ${i === step ? "text-navy font-semibold" : "text-gray-400"}`}>
              {s}
            </span>
            {i < STEPS.length - 1 && <div className={`flex-1 h-px ${i < step ? "bg-gold-dark" : "bg-gray-200"}`} />}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6 md:p-8">
        {/* Step 1: Details */}
        {step === 0 && (
          <div className="space-y-5">
            <h2 className="text-lg text-navy mb-4">Space Details</h2>
            <div>
              <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">SPACE TYPE *</label>
              <select value={form.space_type} onChange={(e) => update("space_type", e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans bg-white focus:outline-none focus:border-navy">
                <option value="">Select type...</option>
                {SPACE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.emoji} {t.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">LISTING TITLE *</label>
              <input type="text" value={form.title} onChange={(e) => update("title", e.target.value)}
                placeholder="e.g. Waterfront Estate - Royal Harbor"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
            </div>
            <div>
              <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">DESCRIPTION *</label>
              <textarea value={form.description} onChange={(e) => update("description", e.target.value)} rows={4}
                placeholder="Describe your space, what makes it special, and ideal use cases..."
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">NEIGHBORHOOD *</label>
                <select value={form.neighborhood} onChange={(e) => update("neighborhood", e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans bg-white focus:outline-none focus:border-navy">
                  <option value="">Select...</option>
                  {NEIGHBORHOODS.map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">ADDRESS (optional)</label>
                <input type="text" value={form.address} onChange={(e) => update("address", e.target.value)}
                  placeholder="Hidden from public"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">MAX CAPACITY *</label>
                <input type="number" value={form.capacity} onChange={(e) => update("capacity", e.target.value)}
                  placeholder="e.g. 80"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">SQUARE FEET</label>
                <input type="number" value={form.square_feet} onChange={(e) => update("square_feet", e.target.value)}
                  placeholder="e.g. 4200"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
            </div>

            {/* Features */}
            <div>
              <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">FEATURES</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {form.features.map((f, i) => (
                  <span key={i} className="px-3 py-1 bg-cream rounded-full text-xs font-sans flex items-center gap-1.5">
                    {f}
                    <button onClick={() => update("features", form.features.filter((_, j) => j !== i))} className="text-gray-400 hover:text-red-500">&times;</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" value={newFeature} onChange={(e) => setNewFeature(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                  placeholder="Add feature (e.g. Heated pool)"
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
                <button onClick={addFeature} className="px-4 py-2 bg-cream text-navy text-sm font-sans rounded-lg hover:bg-gray-100">Add</button>
              </div>
            </div>

            {/* Rules */}
            <div>
              <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">SPACE RULES</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {form.rules.map((r, i) => (
                  <span key={i} className="px-3 py-1 bg-cream rounded-full text-xs font-sans flex items-center gap-1.5">
                    {r}
                    <button onClick={() => update("rules", form.rules.filter((_, j) => j !== i))} className="text-gray-400 hover:text-red-500">&times;</button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input type="text" value={newRule} onChange={(e) => setNewRule(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addRule())}
                  placeholder="Add rule (e.g. No smoking)"
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
                <button onClick={addRule} className="px-4 py-2 bg-cream text-navy text-sm font-sans rounded-lg hover:bg-gray-100">Add</button>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Photos */}
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="text-lg text-navy mb-2">Photos</h2>
            <p className="text-sm text-gray-500 font-sans">High-quality photos are the #1 factor in booking conversions. Upload at least 5 photos.</p>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center">
              <input type="file" multiple accept="image/*" id="photo-upload"
                onChange={(e) => setPhotos([...photos, ...Array.from(e.target.files || [])])}
                className="hidden" />
              <label htmlFor="photo-upload" className="cursor-pointer">
                <div className="text-4xl mb-3">{"\u{1F4F7}"}</div>
                <p className="text-sm text-navy font-semibold mb-1">Click to upload photos</p>
                <p className="text-xs text-gray-400 font-sans">JPG, PNG, WebP up to 10MB each</p>
              </label>
            </div>
            {photos.length > 0 && (
              <div className="grid grid-cols-3 gap-3">
                {photos.map((p, i) => (
                  <div key={i} className="relative rounded-lg overflow-hidden h-24 bg-gray-100">
                    <img src={URL.createObjectURL(p)} alt="" className="w-full h-full object-cover" />
                    <button onClick={() => setPhotos(photos.filter((_, j) => j !== i))}
                      className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white rounded-full text-xs flex items-center justify-center">&times;</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 3: Pricing */}
        {step === 2 && (
          <div className="space-y-5">
            <h2 className="text-lg text-navy mb-2">Pricing</h2>
            <p className="text-sm text-gray-500 font-sans">Set your hourly rate. Naples event venues average $343/hr.</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">HOURLY RATE ($) *</label>
                <input type="number" value={form.hourly_rate} onChange={(e) => update("hourly_rate", e.target.value)}
                  placeholder="e.g. 450"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">MINIMUM HOURS</label>
                <input type="number" value={form.min_hours} onChange={(e) => update("min_hours", e.target.value)}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">DAILY RATE ($)</label>
                <input type="number" value={form.daily_rate} onChange={(e) => update("daily_rate", e.target.value)}
                  placeholder="Optional"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">CLEANING FEE ($)</label>
                <input type="number" value={form.cleaning_fee} onChange={(e) => update("cleaning_fee", e.target.value)}
                  placeholder="Optional"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
              <div>
                <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">SECURITY DEPOSIT ($)</label>
                <input type="number" value={form.security_deposit} onChange={(e) => update("security_deposit", e.target.value)}
                  placeholder="Optional"
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Availability */}
        {step === 3 && (
          <div className="space-y-5">
            <h2 className="text-lg text-navy mb-2">Availability</h2>
            <div>
              <label className="text-xs text-gold-muted font-sans tracking-wider block mb-2">AVAILABILITY TYPE</label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { value: "year_round", label: "Year Round", desc: "Available anytime" },
                  { value: "seasonal", label: "Seasonal", desc: "Specific months" },
                  { value: "flexible", label: "Flexible", desc: "Case by case" },
                ].map((a) => (
                  <button key={a.value} onClick={() => update("availability_type", a.value)}
                    className={`p-3 rounded-lg border text-left transition-colors ${
                      form.availability_type === a.value ? "border-navy bg-navy/5" : "border-gray-200 hover:border-gray-300"
                    }`}>
                    <div className="text-sm font-semibold text-navy">{a.label}</div>
                    <div className="text-xs text-gray-400 font-sans">{a.desc}</div>
                  </button>
                ))}
              </div>
            </div>
            {form.availability_type === "seasonal" && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">AVAILABLE FROM</label>
                  <input type="date" value={form.available_from} onChange={(e) => update("available_from", e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
                </div>
                <div>
                  <label className="text-xs text-gold-muted font-sans tracking-wider block mb-1">AVAILABLE TO</label>
                  <input type="date" value={form.available_to} onChange={(e) => update("available_to", e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm font-sans focus:outline-none focus:border-navy" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 5: Review */}
        {step === 4 && (
          <div className="space-y-5">
            <h2 className="text-lg text-navy mb-2">Review Your Listing</h2>
            <div className="bg-cream rounded-lg p-5 space-y-3">
              <div className="flex justify-between"><span className="text-sm text-gray-500 font-sans">Title</span><span className="text-sm text-navy font-semibold">{form.title}</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500 font-sans">Type</span><span className="text-sm text-navy">{SPACE_TYPES.find((t) => t.value === form.space_type)?.label}</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500 font-sans">Neighborhood</span><span className="text-sm text-navy">{form.neighborhood}</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500 font-sans">Capacity</span><span className="text-sm text-navy">Up to {form.capacity} guests</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500 font-sans">Hourly Rate</span><span className="text-sm text-navy font-semibold">${form.hourly_rate}/hr</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500 font-sans">Photos</span><span className="text-sm text-navy">{photos.length} uploaded</span></div>
              <div className="flex justify-between"><span className="text-sm text-gray-500 font-sans">Features</span><span className="text-sm text-navy">{form.features.length} listed</span></div>
            </div>
            {error && <p className="text-sm text-red-600 font-sans">{error}</p>}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8 pt-5 border-t border-gray-100">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="px-6 py-2.5 text-sm font-sans text-gray-500 hover:text-navy disabled:opacity-30 transition-colors"
          >
            Back
          </button>
          {step < STEPS.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-8 py-2.5 bg-navy text-gold text-sm font-sans rounded-lg tracking-wider hover:bg-navy-light transition-colors"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={submitting || !isSupabaseConfigured}
              className="px-8 py-2.5 bg-navy text-gold text-sm font-sans rounded-lg tracking-wider hover:bg-navy-light transition-colors disabled:opacity-50"
            >
              {submitting ? "Publishing..." : "PUBLISH LISTING"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

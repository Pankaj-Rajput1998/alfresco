import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, PenLine, Star } from 'lucide-react';
import { CLIENT_REVIEWS, PROOF_METRICS } from '../data/catalog';
import { ClientReview, CustomerRequestRecord } from '../types/store';

const CUSTOM_REVIEWS_KEY = 'alfresco_custom_reviews_v1';

interface TradeAndReviewsSectionProps {
  preselectedProduct?: string;
  onRecordRequest?: (req: Omit<CustomerRequestRecord, 'createdAt'>) => void;
}

export const TradeAndReviewsSection: React.FC<TradeAndReviewsSectionProps> = ({
  preselectedProduct,
  onRecordRequest,
}) => {
  const [customReviews, setCustomReviews] = useState<ClientReview[]>(() => {
    try {
      const saved = window.localStorage.getItem(CUSTOM_REVIEWS_KEY);
      return saved ? (JSON.parse(saved) as ClientReview[]) : [];
    } catch {
      return [];
    }
  });
  const allReviews = [...customReviews, ...CLIENT_REVIEWS];

  const [activeReviewIdx, setActiveReviewIdx] = useState(0);
  const [writingReview, setWritingReview] = useState(false);
  const [revAuthor, setRevAuthor] = useState('');
  const [revLocation, setRevLocation] = useState('');
  const [revProduct, setRevProduct] = useState('Braided Rope / Wicker Collection');
  const [revQuote, setRevQuote] = useState('');

  const [name, setName] = useState('');
  const [companyOrCity, setCompanyOrCity] = useState('');
  const [phone, setPhone] = useState('');
  const [projectType, setProjectType] = useState('Private Villa / Terrace');
  const [notes, setNotes] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_REVIEWS_KEY, JSON.stringify(customReviews));
    } catch {
      // Ignore storage quota error
    }
  }, [customReviews]);

  useEffect(() => {
    if (preselectedProduct) {
      setNotes(`Interested in bulk/custom specification for: ${preselectedProduct}`);
    }
  }, [preselectedProduct]);

  const handlePublishReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revAuthor.trim() || !revQuote.trim()) return;
    const newEntry: ClientReview = {
      id: `review-custom-${Date.now()}`,
      author: revAuthor.trim(),
      role: 'Verified Buyer',
      location: revLocation.trim() || 'India',
      projectType: 'Residential Outdoor Setup',
      purchasedSet: revProduct.trim() || 'Alfresco Edition Outdoor Set',
      quote: revQuote.trim(),
    };
    setCustomReviews((prev) => [newEntry, ...prev]);
    setActiveReviewIdx(0);
    setWritingReview(false);
    setRevAuthor('');
    setRevLocation('');
    setRevQuote('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || phone.trim().length < 8) {
      setFormError('Please provide your name and a valid phone number.');
      return;
    }

    const refId = `AE-TRD-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
    setFormError('');
    onRecordRequest?.({
      id: refId,
      type: 'trade-quote',
      title: `Trade / B2B Quote · ${projectType}`,
      summary: `${name.trim()} (${companyOrCity.trim() || 'India'}) — ${
        notes.trim() || 'Custom Trade Quote'
      }`,
      contactPhone: phone.trim(),
    });
  };

  const activeReview = allReviews[activeReviewIdx] ?? allReviews[0];

  return (
    <section id="trade" className="w-full py-16 lg:py-20 bg-[#F6F8FB] border-t border-[#DCE3EC]">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 space-y-14">
        {/* 6-Metric Trust & Credentials Strip */}
        <div>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
              Proven Across India
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#0F213B]">
              Trusted by Homeowners, Resorts &amp; Architectural Practices
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {PROOF_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-5 rounded-xl bg-white border border-[#DCE3EC]"
              >
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#0F213B] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs text-[#344861] leading-snug">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Split: Deep Navy "Hear from Our Happy Clients" + Trade Quote Desk */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: "Hear from Our Happy Clients" Deep Navy Showcase */}
          <div className="lg:col-span-7 space-y-5">
            <div className="p-7 sm:p-9 rounded-2xl bg-[#0F213B] text-white">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#DEC18C]">
                    Verified Homeowners &amp; Hospitality
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-white">
                    Hear from Our Happy Clients
                  </h3>
                </div>

                {/* Prev / Next + Write Review Controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setWritingReview((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md border border-white/25 text-[#DEC18C] hover:border-[#DEC18C] hover:text-white transition-colors"
                  >
                    <PenLine className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{writingReview ? 'Cancel' : 'Add Review'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveReviewIdx(
                        (prev) => (prev - 1 + allReviews.length) % allReviews.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-white/25 inline-flex items-center justify-center text-[#DCE5F2] hover:border-[#DEC18C] hover:text-white transition-colors"
                    aria-label="Previous client review"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveReviewIdx((prev) => (prev + 1) % allReviews.length)
                    }
                    className="w-9 h-9 rounded-full border border-white/25 inline-flex items-center justify-center text-[#DCE5F2] hover:border-[#DEC18C] hover:text-white transition-colors"
                    aria-label="Next client review"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {writingReview ? (
                <form
                  onSubmit={handlePublishReview}
                  className="mt-6 p-5 rounded-xl bg-[#142A4A] border border-white/15 space-y-3"
                >
                  <p className="text-xs font-semibold text-[#DEC18C]">
                    Share Your Alfresco Edition Experience
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={revAuthor}
                      onChange={(e) => setRevAuthor(e.target.value)}
                      placeholder="Your Name *"
                      className="h-10 px-3 text-xs bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                    />
                    <input
                      type="text"
                      value={revLocation}
                      onChange={(e) => setRevLocation(e.target.value)}
                      placeholder="City (e.g. Pune / Goa)"
                      className="h-10 px-3 text-xs bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <input
                    type="text"
                    value={revProduct}
                    onChange={(e) => setRevProduct(e.target.value)}
                    placeholder="Purchased Set (e.g. Udaipur Braided Rope Swing)"
                    className="w-full h-10 px-3 text-xs bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={revQuote}
                    onChange={(e) => setRevQuote(e.target.value)}
                    placeholder="Write how your terrace/patio furniture performs..."
                    className="w-full p-3 text-xs bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 min-h-[40px] bg-[#D4AF37] text-[#0F213B] text-xs font-semibold rounded-md hover:bg-[#DEC18C] transition-colors"
                  >
                    Publish Verified Review
                  </button>
                </form>
              ) : (
                <>
                  {/* 5 Gold Stars */}
                  <div className="mt-6 flex items-center gap-1 text-[#D4AF37]" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>

                  <blockquote className="mt-4 font-display text-xl sm:text-2xl text-white leading-relaxed">
                    “{activeReview.quote}”
                  </blockquote>

                  <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {activeReview.author}
                      </p>
                      <p className="text-xs text-[#DEC18C]">
                        {activeReview.role} — {activeReview.location} · {activeReview.projectType}
                      </p>
                    </div>
                    <span className="text-xs text-[#B8C7DC]">{activeReview.purchasedSet}</span>
                  </div>
                </>
              )}

              {/* Client Selector Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {allReviews.map((review, idx) => {
                  const active = idx === activeReviewIdx;
                  return (
                    <button
                      key={review.id}
                      type="button"
                      onClick={() => {
                        setWritingReview(false);
                        setActiveReviewIdx(idx);
                      }}
                      className={`px-3 py-1.5 text-xs rounded-md border transition-colors ${
                        active
                          ? 'bg-[#D4AF37] text-[#0F213B] border-[#D4AF37] font-semibold'
                          : 'bg-[#142A4A] text-[#DCE5F2] border-white/15 hover:border-white/40'
                      }`}
                    >
                      {review.author} ({review.location})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive B2B, Hospitality & Architect Quote Form */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white text-[#0F213B] border border-[#DCE3EC]">
            <p className="text-xs font-semibold tracking-wider text-[#9A7426]">
              B2B &amp; Trade Desk
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#0F213B]">
              Request Architect or Resort Pricing
            </h3>
            <p className="mt-2 text-sm text-[#344861] leading-relaxed">
              Flat 20% trade savings, 18% GST tax invoicing, and custom Sunbrella swatch dispatch
              for hospitality, cafés, and residential projects.
            </p>

            {submittedRef ? (
              <div className="mt-6 p-5 rounded-lg bg-[#F6F8FB] border border-[#DCE3EC] space-y-3">
                <div className="flex items-center gap-2 text-[#0F213B]">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold">
                    Trade Request Logged · {submittedRef}
                  </span>
                </div>
                <p className="text-xs text-[#344861] leading-relaxed">
                  Thank you, {name}. Our B2B desk will contact you on{' '}
                  <span className="font-mono text-[#0F213B]">{phone}</span> with CAD specs, swatch
                  dispatch options, and trade pricing.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setNotes('');
                  }}
                  className="text-xs font-semibold text-[#0F213B] underline underline-offset-4"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {formError && (
                  <p className="p-2.5 rounded bg-red-50 border border-red-200 text-xs text-red-800">
                    {formError}
                  </p>
                )}

                <div>
                  <label htmlFor="trade-name" className="block text-xs font-medium text-[#0F213B] mb-1">
                    Full Name
                  </label>
                  <input
                    id="trade-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ar. Kabir Malhotra"
                    className="w-full h-10 px-3 text-sm bg-[#F6F8FB] border border-[#DCE3EC] rounded-md text-[#0F213B] placeholder:text-[#78899E] focus:outline-none focus:border-[#0F213B]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="trade-phone" className="block text-xs font-medium text-[#0F213B] mb-1">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="trade-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-10 px-3 text-sm bg-[#F6F8FB] border border-[#DCE3EC] rounded-md text-[#0F213B] placeholder:text-[#78899E] focus:outline-none focus:border-[#0F213B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="trade-city" className="block text-xs font-medium text-[#0F213B] mb-1">
                      Studio / City
                    </label>
                    <input
                      id="trade-city"
                      type="text"
                      value={companyOrCity}
                      onChange={(e) => setCompanyOrCity(e.target.value)}
                      placeholder="Mumbai / Goa / NCR"
                      className="w-full h-10 px-3 text-sm bg-[#F6F8FB] border border-[#DCE3EC] rounded-md text-[#0F213B] placeholder:text-[#78899E] focus:outline-none focus:border-[#0F213B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="trade-type" className="block text-xs font-medium text-[#0F213B] mb-1">
                    Project Category
                  </label>
                  <select
                    id="trade-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full h-10 px-3 text-sm bg-[#F6F8FB] border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
                  >
                    <option>Private Villa / Terrace</option>
                    <option>Resort / Boutique Hotel</option>
                    <option>Architect / Interior Designer Trade</option>
                    <option>Restaurant / Rooftop Café</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="trade-notes" className="block text-xs font-medium text-[#0F213B] mb-1">
                    Furniture Requirement &amp; Quantities
                  </label>
                  <textarea
                    id="trade-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. 6 pool loungers, 2 canopy daybeds, 4 dining sets..."
                    className="w-full p-3 text-sm bg-[#F6F8FB] border border-[#DCE3EC] rounded-md text-[#0F213B] placeholder:text-[#78899E] focus:outline-none focus:border-[#0F213B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-11 bg-[#0F213B] text-white text-sm font-semibold rounded-md hover:bg-[#19355D] transition-colors"
                >
                  Request Custom Trade Quote
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

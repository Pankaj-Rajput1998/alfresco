import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, PhoneCall, X } from 'lucide-react';
import { CustomerRequestRecord } from '../types/store';

interface QuickQuestionModalProps {
  isOpen: boolean;
  initialTopic?: string;
  initialProduct?: string;
  onClose: () => void;
  onRecordRequest?: (req: Omit<CustomerRequestRecord, 'createdAt'>) => void;
}

const QUESTION_TOPICS = [
  'Custom Dimensions & Layout',
  'Frame & Fabric Weather Proofing',
  'Delivery Time & Installation',
  'EMI, 10% COD & GST Invoice',
  'Request Free Fabric Swatches',
];

export const QuickQuestionModal: React.FC<QuickQuestionModalProps> = ({
  isOpen,
  initialTopic,
  initialProduct,
  onClose,
  onRecordRequest,
}) => {
  const [topic, setTopic] = useState(QUESTION_TOPICS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [question, setQuestion] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedRef(null);
    if (initialTopic) {
      setTopic(initialTopic);
    }
    if (initialProduct) {
      setQuestion(
        `Hi Alfresco team, I am interested in ${initialProduct} and would like quick guidance on finishes, sizing, and delivery ETA.`
      );
    } else if (initialTopic) {
      setQuestion(`Hi Alfresco team, please advise on: ${initialTopic}.`);
    } else {
      setQuestion('');
    }
  }, [isOpen, initialTopic, initialProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappMessage = encodeURIComponent(
    [
      'Hello Alfresco Edition Studio,',
      initialProduct ? `Product: ${initialProduct}` : '',
      `Topic: ${topic}`,
      city ? `City: ${city}` : '',
      question ? `Question: ${question}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    const refId = `AE-CALL-${Math.floor(10000 + Math.random() * 89999)}`;
    setSubmittedRef(refId);
    onRecordRequest?.({
      id: refId,
      type: 'callback',
      title: `15-Min Callback · ${initialProduct || topic}`,
      summary: `${name.trim()}${city.trim() ? ` (${city.trim()})` : ''} — ${
        question.trim() || topic
      }`,
      contactPhone: phone.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F213B]/75 backdrop-blur-[2px] p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-question-title"
    >
      <div
        className="w-full max-w-xl bg-white rounded-2xl border border-[#DCE3EC] shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#0F213B] text-white flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#DEC18C]">
              Direct Outdoor Specialist · +91 76776 22997
            </p>
            <h2 id="quick-question-title" className="font-display text-2xl font-semibold mt-0.5">
              Ask a Question or Book 15-Min Callback
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-[#DCE5F2] hover:bg-white/10 transition-colors"
            aria-label="Close question dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRef ? (
            <div className="py-4 space-y-4">
              <div className="p-4 rounded-xl bg-[#EEF2F7] border border-[#DCE3EC] flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0F213B] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#0F213B]">
                    Callback Request Confirmed ({submittedRef})
                  </p>
                  <p className="text-xs text-[#344861] mt-1 leading-relaxed">
                    Thank you, {name}. Our outdoor furniture specialist will reach out on{' '}
                    <span className="font-mono font-medium text-[#0F213B]">{phone}</span> within
                    15 minutes during studio hours (10 AM – 7 PM IST).
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`https://wa.me/917677622997?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold rounded-md bg-[#0F213B] text-white hover:bg-[#19355D] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#DEC18C]" aria-hidden="true" />
                  <span>Send Details on WhatsApp Now</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 min-h-[42px] text-xs font-medium border border-[#DCE3EC] rounded-md text-[#0F213B] hover:border-[#0F213B] transition-colors"
                >
                  Return to Catalog
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {initialProduct && (
                <div className="px-3.5 py-2.5 rounded-lg bg-[#F6F8FB] border border-[#DCE3EC] text-xs text-[#344861]">
                  Regarding:{' '}
                  <strong className="text-[#0F213B] font-semibold">{initialProduct}</strong>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#0F213B] mb-2">
                  What can we clarify for you?
                </label>
                <div className="flex flex-wrap gap-2">
                  {QUESTION_TOPICS.map((item) => {
                    const active = topic === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3 py-1.5 min-h-[34px] text-xs rounded-md border transition-colors ${
                          active
                            ? 'bg-[#0F213B] text-white border-[#0F213B] font-medium'
                            : 'bg-[#F6F8FB] text-[#344861] border-[#DCE3EC] hover:border-[#0F213B]'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="ask-name" className="block text-xs font-medium text-[#0F213B] mb-1">
                    Your Name *
                  </label>
                  <input
                    id="ask-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full h-10 px-3 text-xs bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
                  />
                </div>
                <div>
                  <label htmlFor="ask-phone" className="block text-xs font-medium text-[#0F213B] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="ask-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full h-10 px-3 text-xs bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
                  />
                </div>
                <div>
                  <label htmlFor="ask-city" className="block text-xs font-medium text-[#0F213B] mb-1">
                    City / PIN Code
                  </label>
                  <input
                    id="ask-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Gurugram / Goa"
                    className="w-full h-10 px-3 text-xs bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ask-note" className="block text-xs font-medium text-[#0F213B] mb-1">
                  Your Question or Balcony / Terrace Dimensions
                </label>
                <textarea
                  id="ask-note"
                  rows={3}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Share space dimensions, custom rope/fabric preferences, or delivery date..."
                  className="w-full p-3 text-xs bg-white border border-[#DCE3EC] rounded-md text-[#0F213B] focus:outline-none focus:border-[#0F213B]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] text-xs font-semibold rounded-md bg-[#0F213B] text-white hover:bg-[#19355D] transition-colors whitespace-nowrap"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#DEC18C]" aria-hidden="true" />
                  <span>Request Instant Callback</span>
                </button>

                <a
                  href={`https://wa.me/917677622997?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-xs font-semibold rounded-md border border-[#0F213B] text-[#0F213B] hover:bg-[#EEF2F7] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#9A7426]" aria-hidden="true" />
                  <span>Chat on WhatsApp Instead</span>
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

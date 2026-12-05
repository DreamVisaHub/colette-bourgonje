import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  Phone,
  Search,
  ShieldCheck,
} from 'lucide-react';

const API_BASE_URL = 'https://offer-letter-app.onrender.com';
const DEFAULT_COMPANY_ID = '6b13e8e178a4e1427d94bdf6';

export interface OfferCompany {
  _id?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferRecord {
  _id: string;
  reference: string;
  status: 'Approved' | 'Sent' | 'Draft' | string;
  company?: OfferCompany;
  file?: OfferFile;
  notes?: string;
  createdAt?: string;
}

interface OfferApiResponse {
  success: boolean;
  message?: string;
  data?: OfferRecord;
  errors?: unknown[];
}

function formatIssueDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '—';
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}

function getStatusBadgeClasses(status?: string): string {
  const normalized = (status || '').trim().toLowerCase();
  if (normalized === 'approved') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
  if (normalized === 'sent') {
    return 'bg-[#DCE8F5] text-[#113E6B] border-[#6BA4D9]/45';
  }
  if (normalized === 'draft') {
    return 'bg-amber-50 text-amber-800 border-amber-200';
  }
  return 'bg-[#E2EAF2] text-[#1E293B] border-[#113E6B]/15';
}

function getDocumentKind(file?: OfferFile): 'pdf' | 'image' | 'other' | 'none' {
  const rawUrl = file?.url?.trim();
  if (!rawUrl) return 'none';

  const cleanFormat = (file?.format || '').trim().toLowerCase();
  const urlWithoutQuery = rawUrl.split('#')[0].split('?')[0].toLowerCase();

  if (cleanFormat === 'pdf' || urlWithoutQuery.endsWith('.pdf')) {
    return 'pdf';
  }

  if (
    ['png', 'jpg', 'jpeg', 'webp'].includes(cleanFormat) ||
    /\.(png|jpe?g|webp)$/i.test(urlWithoutQuery)
  ) {
    return 'image';
  }

  return 'other';
}

function buildPdfViewerUrl(rawUrl: string): string {
  return rawUrl.includes('#') ? rawUrl : `${rawUrl}#toolbar=0&navpanes=0`;
}

export function OfferLetterVerification() {
  const [referenceInput, setReferenceInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [offer, setOffer] = useState<OfferRecord | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const verifyReference = async (rawValue: string) => {
    const cleanRef = rawValue.trim().toUpperCase();
    setReferenceInput(cleanRef);

    if (!cleanRef) {
      setOffer(null);
      setError('Please enter a valid offer reference number before searching.');
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setError(null);

    try {
      const endpoint = new URL('/api/v1/public/offers', API_BASE_URL);
      endpoint.searchParams.set('companyId', DEFAULT_COMPANY_ID);
      endpoint.searchParams.set('reference', cleanRef);

      const response = await fetch(endpoint.toString(), {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      });

      let payload: OfferApiResponse | null = null;
      try {
        payload = (await response.json()) as OfferApiResponse;
      } catch {
        payload = null;
      }

      if (!response.ok || !payload?.success || !payload?.data) {
        setOffer(null);
        setError(
          payload?.message ||
            'No matching offer record was found. Please check your reference number and try again.'
        );
        return;
      }

      setOffer(payload.data);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setOffer(null);
      setError(
        'Unable to reach the verification service right now. Please check your connection and try again.'
      );
    } finally {
      if (abortControllerRef.current === controller) {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void verifyReference(referenceInput);
  };

  const docKind = getDocumentKind(offer?.file);

  return (
    <section
      id="verify-offer"
      className="py-18 lg:py-24 bg-[#FFFFFF] border-y border-[#113E6B]/10"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
        {/* Centered Executive Lookup Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10 lg:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DCE8F5] text-[#113E6B] text-xs font-semibold tracking-[0.12em] uppercase">
            <ShieldCheck className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
            <span>Official Credential Verification</span>
          </div>

          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#113E6B]">
            Offer Letter Verification &amp; Document Lookup
          </h2>

          <p className="text-[16px] leading-[1.7] text-[#1E293B]/80 max-w-2xl mx-auto">
            Confirm the authenticity of an issued employment offer letter by entering your unique
            reference code below to inspect official record details and the verified document.
          </p>
        </div>

        {/* Centered Search Box Card */}
        <div className="max-w-3xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="rounded-[1.75rem] bg-[#F4F7FB] border border-[#113E6B]/14 p-3 sm:p-4 shadow-[0_18px_45px_-26px_rgba(17,62,107,0.28)]"
          >
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <label htmlFor="offer-reference-input" className="sr-only">
                Offer Letter Reference Number
              </label>
              <div className="relative flex-1">
                <Search
                  className="w-5 h-5 text-[#113E6B]/55 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="offer-reference-input"
                  type="text"
                  value={referenceInput}
                  onChange={(e) => setReferenceInput(e.target.value.toUpperCase())}
                  placeholder="Enter offer reference number"
                  autoComplete="off"
                  spellCheck={false}
                  disabled={loading}
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-[#FFFFFF] border border-[#113E6B]/18 text-[15px] font-medium tracking-wider text-[#113E6B] placeholder:text-[#475569]/60 placeholder:tracking-normal placeholder:font-normal focus:border-[#113E6B] disabled:opacity-70"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                aria-busy={loading}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#113E6B] text-[#F4F7FB] text-sm font-semibold hover:bg-[#0A2544] transition-all duration-150 active:scale-[0.99] whitespace-nowrap shrink-0 disabled:opacity-75 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#F5A623]" aria-hidden="true" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#F5A623]" aria-hidden="true" />
                    <span>Verify Reference</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Loading State Banner */}
          {loading && (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-2xl bg-[#F4F7FB] border border-[#113E6B]/12 px-6 py-8 flex flex-col items-center justify-center gap-3 text-center"
            >
              <Loader2 className="w-7 h-7 animate-spin text-[#113E6B]" aria-hidden="true" />
              <div>
                <p className="font-display text-base font-bold text-[#113E6B]">
                  Checking official verification registry
                </p>
                <p className="text-sm text-[#475569] mt-0.5">
                  Retrieving offer details and official document preview...
                </p>
              </div>
            </div>
          )}

          {/* Error Alert Banner */}
          {!loading && error && (
            <div
              role="alert"
              className="mt-6 rounded-2xl bg-rose-50 border border-rose-200 px-5 py-4 flex items-start gap-3.5 text-rose-900"
            >
              <AlertCircle className="w-5 h-5 text-rose-600 mt-0.5 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5 text-left">
                <p className="font-display text-sm font-bold text-rose-900">
                  Verification Unsuccessful
                </p>
                <p className="text-sm text-rose-800/90 leading-relaxed">{error}</p>
              </div>
            </div>
          )}
        </div>

        {/* Success Result Card + Document Viewer */}
        {!loading && offer && (
          <div className="max-w-5xl mx-auto mt-10 rounded-[2rem] bg-[#F4F7FB] border border-[#113E6B]/14 shadow-[0_24px_60px_-28px_rgba(17,62,107,0.26)] overflow-hidden">
            {/* Result Card Header */}
            <div className="bg-[#FFFFFF] border-b border-[#113E6B]/12 p-6 sm:p-8">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                    <span>Verified Official Record</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#113E6B] tabular-nums">
                      {offer.reference}
                    </h3>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadgeClasses(
                        offer.status
                      )}`}
                    >
                      {offer.status}
                    </span>
                  </div>
                </div>

                {/* Issue Date Metadata */}
                <div className="flex items-center gap-3 rounded-2xl bg-[#F4F7FB] border border-[#113E6B]/12 px-4 py-3 self-start lg:self-auto">
                  <div className="w-9 h-9 rounded-xl bg-[#DCE8F5] text-[#113E6B] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                      Issue Date
                    </p>
                    <p className="font-display text-sm font-bold text-[#113E6B] tabular-nums">
                      {formatIssueDate(offer.createdAt)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Company & Record Metadata Grid */}
              <div className="mt-6 pt-6 border-t border-[#113E6B]/10 grid grid-cols-1 md:grid-cols-12 gap-5">
                <div className="md:col-span-7 rounded-2xl bg-[#F4F7FB] border border-[#113E6B]/10 p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#113E6B] text-[#F5A623] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                      Issuing Organization
                    </p>
                    <p className="font-display text-base sm:text-lg font-bold text-[#113E6B]">
                      {offer.company?.name || 'Verified Employer'}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#1E293B]/80 pt-0.5">
                      {offer.company?.email && (
                        <a
                          href={`mailto:${offer.company.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#113E6B] transition-colors break-all"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                          <span>{offer.company.email}</span>
                        </a>
                      )}
                      {offer.company?.phone && (
                        <a
                          href={`tel:${offer.company.phone.replace(/[^\d+]/g, '')}`}
                          className="inline-flex items-center gap-1.5 hover:text-[#113E6B] transition-colors tabular-nums"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#0284C7] shrink-0" aria-hidden="true" />
                          <span>{offer.company.phone}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 rounded-2xl bg-[#F4F7FB] border border-[#113E6B]/10 p-4 sm:p-5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#DCE8F5] text-[#113E6B] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                      Verification Note
                    </p>
                    <p className="text-sm leading-relaxed text-[#1E293B]/85">
                      {offer.notes || 'Official offer record confirmed via public verification.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Document Preview (PDF / Image) */}
            {offer.file?.url && (
              <div className="p-5 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#113E6B]/75">
                    Official Document Preview
                  </p>
                </div>

                {docKind === 'pdf' && (
                  <iframe
                    src={buildPdfViewerUrl(offer.file.url)}
                    title="Official Offer Document Preview"
                    className="w-full h-[600px] rounded-xl border border-[#113E6B]/15 bg-[#FFFFFF]"
                  />
                )}

                {docKind === 'image' && (
                  <div className="rounded-xl bg-[#FFFFFF] border border-[#113E6B]/12 p-4 sm:p-6">
                    <img
                      src={offer.file.url}
                      alt="Offer Document"
                      className="max-h-[600px] object-contain mx-auto rounded-xl shadow"
                    />
                  </div>
                )}

                {docKind === 'other' && (
                  <iframe
                    src={offer.file.url}
                    title="Official Offer Document Preview"
                    className="w-full h-[600px] rounded-xl border border-[#113E6B]/15 bg-[#FFFFFF]"
                  />
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

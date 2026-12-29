import { useState } from 'react';
import {
  CalendarDays,
  Clock,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import {
  TRAX_FACEBOOK_URL,
  TRAX_GOOGLE_PROFILE_URL,
  TRAX_INSTAGRAM_URL,
} from '../data/defaultCms';
import { resolveAssetUrl } from '../utils/assetUrl';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onOpenAdminCms?: () => void;
}

const SERVICE_BASE_TAG = 'Manatee · Sarasota · Charlotte';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onOpenAdminCms,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const footerCopy = cms.sections.footer;
  const [logoFailed, setLogoFailed] = useState(false);

  const cityBadges =
    biz.serviceCities.length > 0
      ? biz.serviceCities
      : [
          'Manatee County',
          'Sarasota County',
          'Charlotte County',
          'Venice',
          'Sarasota',
          'Bradenton',
          'Lakewood Ranch',
          'North Port',
          'Port Charlotte',
          'Punta Gorda',
        ];

  const hasPhone = Boolean(biz.phone && biz.phone.trim().length > 0);
  const hasEmail = Boolean(biz.email && biz.email.trim().length > 0);

  return (
    <footer className="bg-[#221E15] text-[#EEECDF] border-t border-[#827351]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-28 sm:pb-28 space-y-10">
        {/* Top Row: Brand Identity, Base Location, Schedule & Service Area */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#EEECDF]/12">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              {biz.logoUrl && !logoFailed ? (
                <span className="inline-flex items-center justify-center rounded-lg bg-[#EEEEEE] border border-[#827351]/60 px-1.5 py-1 shadow-sm shrink-0 overflow-hidden">
                  <img
                    src={resolveAssetUrl(biz.logoUrl)}
                    alt={biz.businessName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-10 w-auto max-w-[60px] rounded-[4px] object-contain"
                  />
                </span>
              ) : (
                <BrandMark size="md" />
              )}
              <div>
                <p className="font-display text-xl text-[#FAF9F4] leading-tight">
                  {biz.businessName}
                </p>
                <p className="text-xs text-[#C8B994] font-medium mt-0.5">
                  {SERVICE_BASE_TAG}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#EEECDF]/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C6D18B]">
              {t.footer.contactTitle}
            </p>
            <ul className="space-y-2.5 text-sm text-[#EEECDF]">
              {hasPhone && (
                <li>
                  <a
                    href={biz.phoneHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openCallModal();
                    }}
                    className="inline-flex items-center gap-2 hover:text-[#C6D18B] transition-colors font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#C6D18B] shrink-0" aria-hidden="true" />
                    <span>{biz.phone}</span>
                  </a>
                </li>
              )}

              {hasEmail && (
                <li>
                  <a
                    href={`mailto:${biz.email}`}
                    className="inline-flex items-center gap-2 hover:text-[#C6D18B] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="w-4 h-4 text-[#C8B994] shrink-0" aria-hidden="true" />
                    <span>{biz.email}</span>
                  </a>
                </li>
              )}

              <li className="flex items-start gap-2 text-[#EEECDF]/85">
                <MapPin className="w-4 h-4 text-[#C6D18B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {language === 'es'
                    ? 'Condados de Manatee, Sarasota y Charlotte, FL'
                    : 'Manatee, Sarasota & Charlotte Counties, FL'}
                </span>
              </li>

              <li className="flex items-center gap-2 text-[#EEECDF]/85">
                <ShieldCheck
                  className="w-4 h-4 text-[#C8B994] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-xs">
                  {language === 'es'
                    ? 'Desbroce Forestal · Limpieza · Entradas'
                    : 'Forestry Mulching · Clearing · Driveways'}
                </span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C6D18B]">
              {t.footer.hoursTitle}
            </p>
            <div className="flex items-start gap-2 text-sm text-[#EEECDF]/90">
              <Clock
                className="w-4 h-4 text-[#C8B994] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p>{biz.operatingHours[language]}</p>
                <p className="text-xs text-[#EEECDF]/75 mt-1">
                  {language === 'es'
                    ? 'Cotizaciones gratis en sitio · Suroeste de Florida.'
                    : 'Complimentary on-site estimates across SW Florida.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-2.5 text-xs">
              <a
                href={TRAX_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#C6D18B] hover:text-white transition-colors"
              >
                <span>Google Business</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-[#EEECDF]/25" aria-hidden="true">
                ·
              </span>
              <a
                href={TRAX_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#EEECDF]/90 hover:text-[#C8B994] transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-[#EEECDF]/25" aria-hidden="true">
                ·
              </span>
              <a
                href={TRAX_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#C8B994] hover:text-white transition-colors"
              >
                <span>Facebook</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#C6D18B]">
              {t.footer.navigationTitle}
            </p>
            <ul className="space-y-2 text-sm text-[#EEECDF]/85">
              <li>
                <a href="#estimator" className="hover:text-[#C6D18B] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[#C6D18B] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#C6D18B] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[#C6D18B] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#C6D18B] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Coverage Card */}
        <div className="bg-[#2E291D] border border-[#827351]/40 rounded-xl overflow-hidden shadow-lg">
          <div className="px-4 sm:px-5 py-3 border-b border-[#EEECDF]/12 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FAF9F4]">
              <MapPin className="w-4 h-4 text-[#C6D18B]" aria-hidden="true" />
              <span>
                {t.footer.serviceAreaTitle} · Manatee, Sarasota &amp; Charlotte Counties
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={TRAX_GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#596424] hover:bg-[#434C1A] border border-[#788535] text-white px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>{language === 'es' ? 'Ver Perfil Google' : 'Google Business Profile'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={TRAX_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#C8B994]/35 hover:border-[#C6D18B] text-[#EEECDF] hover:text-[#C6D18B] px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={TRAX_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#C8B994]/35 hover:border-[#C6D18B] text-[#EEECDF] hover:text-[#C6D18B] px-3 py-1.5 text-xs font-semibold transition-colors"
              >
                <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#1A160F] via-[#221E15] to-[#2E291D]">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-sm font-medium text-[#FAF9F4]">
                {language === 'es'
                  ? 'Desbroce forestal ecológico, limpieza de terrenos pequeños y medianos, preparación y limpieza ante tormentas, y renovación de entradas en concha, grava o asfalto reciclado.'
                  : 'Eco-friendly forestry mulching, small to mid-sized land clearing, storm preparation & cleanup, and shell, gravel, or recycled asphalt driveway resurfacing.'}
              </p>
              <p className="text-xs text-[#EEECDF]/75">
                {language === 'es'
                  ? 'Agenda tu visita gratuita en el calendario (Lun–Vie) o llama directamente al (941) 451-9113.'
                  : 'Schedule your free on-site evaluation on the weekday calendar or call directly at (941) 451-9113.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {cityBadges.map((city) => (
                <span
                  key={city}
                  className="rounded bg-[#221E15]/90 border border-[#827351]/50 px-2.5 py-1 text-xs font-medium text-[#EEECDF]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Credits (ONLY company name changed per instructions) + Utility Tools */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#C8B994]">
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
            <p className="text-[#EEECDF]/85">
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </p>
            <a
              href="https://rafaellora.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 w-fit rounded-md bg-[#596424] hover:bg-[#434C1A] border border-[#827351]/55 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors whitespace-nowrap"
            >
              <span>Designed &amp; Developed By RafaelLora.net</span>
              <ExternalLink className="w-3 h-3 shrink-0 text-[#C6D18B]" aria-hidden="true" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {onOpenAdminCms && (
              <button
                type="button"
                onClick={onOpenAdminCms}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#2E291D] hover:bg-[#596424] border border-[#827351]/50 hover:border-[#788535] px-3 py-1.5 text-xs font-semibold text-[#EEECDF] hover:text-white shadow-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Admin CMS</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EEECDF]/85 hover:text-[#C6D18B] transition-colors cursor-pointer px-2 py-1"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.ownerAgendaButton}</span>
            </button>

            <button
              type="button"
              onClick={onOpenContractorTool}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EEECDF]/85 hover:text-[#C6D18B] transition-colors cursor-pointer px-2 py-1"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.footer.contractorToolButton}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

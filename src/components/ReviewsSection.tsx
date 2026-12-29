import { ExternalLink, Globe, Instagram, MapPin, MessageSquare, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCms } from '../context/CmsContext';
import {
  TRAX_FACEBOOK_URL,
  TRAX_GOOGLE_PROFILE_URL,
  TRAX_INSTAGRAM_URL,
} from '../data/defaultCms';

export function ReviewsSection() {
  const { language, t } = useLanguage();
  const { cms } = useCms();
  const sec = cms.sections.reviews;
  const rating = cms.business.googleRating || 5.0;
  const hasReviews = cms.reviews.length > 0;

  return (
    <section
      id="reviews"
      className="wood-grain-band text-[#EEECDF] py-16 sm:py-22 border-b border-[#827351]/35"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs sm:text-sm font-semibold text-[#C6D18B]">
              {sec.kicker[language]}
            </p>
            <h2
              className="font-display font-normal text-4xl sm:text-5xl tracking-[-0.01em] text-[#FAF9F4] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              {sec.title[language]}
            </h2>
            <p className="text-sm sm:text-base text-[#EEECDF]/85 leading-relaxed">
              {sec.subtitle[language]}
            </p>
          </div>

          {hasReviews && cms.business.googleReviewCount > 0 && (
            <div className="bg-[#2E291D] border border-[#827351]/50 rounded-xl px-5 py-4 flex items-center gap-4 shrink-0 self-start md:self-auto shadow-lg">
              <div>
                <p className="font-display text-3xl text-[#C6D18B] leading-none tabular-nums">
                  {rating.toFixed(1)}
                </p>
                <div className="flex items-center gap-0.5 text-[#C8B994] mt-1" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <div className="border-l border-[#EEECDF]/15 pl-4 text-xs">
                <p className="font-semibold text-[#FAF9F4]">
                  {cms.business.googleRatingLabel[language]}
                </p>
                <p className="text-[#EEECDF]/75 mt-0.5">
                  Manatee · Sarasota · Charlotte
                </p>
              </div>
            </div>
          )}
        </div>

        {/* If CMS holds real reviews, render symmetrical undated grid; otherwise showcase verified live social/review profiles */}
        {hasReviews ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cms.reviews.map((review) => {
              const text = language === 'es' ? review.textEs : review.textEn;

              return (
                <article
                  key={review.id}
                  className="bg-[#2E291D] border border-[#827351]/30 hover:border-[#C6D18B]/50 transition-colors rounded-xl p-6 flex flex-col justify-between gap-5 shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-[#C8B994]"
                        aria-label={`${review.rating} out of 5 stars`}
                      >
                        {Array.from({ length: Math.max(1, Math.min(5, review.rating || 5)) }).map(
                          (_, i) => (
                            <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                          )
                        )}
                      </div>

                      <span className="text-[11px] font-medium text-[#C6D18B]">
                        {t.reviews.googleBadge}
                      </span>
                    </div>

                    <div className="relative">
                      <Quote
                        className="w-5 h-5 text-[#827351]/70 mb-2"
                        aria-hidden="true"
                      />
                      <p className="text-sm text-[#EEECDF]/92 leading-relaxed">{text}</p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#EEECDF]/12 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <p className="font-semibold text-[#FAF9F4]">{review.author}</p>
                      <p className="text-[#EEECDF]/75 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#C6D18B]" aria-hidden="true" />
                        <span>{review.location}</span>
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={TRAX_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#2E291D] border border-[#827351]/40 hover:border-[#C6D18B] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#596424] text-white flex items-center justify-center">
                  <Globe className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-normal text-2xl text-[#FAF9F4]">
                    Google Business
                  </h3>
                  <p className="text-sm text-[#EEECDF]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Consulta reseñas verificadas directamente en Google o comparte tu experiencia tras nuestro trabajo en tu propiedad.'
                      : 'Browse live customer reviews directly on Google Business or share feedback after we finish your property.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6D18B] group-hover:text-white transition-colors">
                <span>{language === 'es' ? 'Abrir Perfil en Google' : 'Open Google Profile'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <a
              href={TRAX_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#2E291D] border border-[#827351]/40 hover:border-[#C6D18B] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#827351] text-white flex items-center justify-center">
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-normal text-2xl text-[#FAF9F4]">
                    Instagram
                  </h3>
                  <p className="text-sm text-[#EEECDF]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Sigue @traxlandmanagement para ver videos recientes de desbroce forestal, antes y después, y proyectos en el suroeste de Florida.'
                      : 'Follow @traxlandmanagement for recent forestry mulching clips, before-and-after results, and local SW Florida jobs.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C8B994] group-hover:text-white transition-colors">
                <span>@traxlandmanagement</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <a
              href={TRAX_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#2E291D] border border-[#827351]/40 hover:border-[#C6D18B] rounded-xl p-6 flex flex-col justify-between gap-6 transition-colors shadow-md"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#596424] text-white flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-normal text-2xl text-[#FAF9F4]">
                    Facebook
                  </h3>
                  <p className="text-sm text-[#EEECDF]/85 leading-relaxed">
                    {language === 'es'
                      ? 'Visita nuestra página oficial en Facebook para ver publicaciones de campo, recomendaciones o enviarnos un mensaje directo.'
                      : 'Visit our official Facebook page to view job updates, community recommendations, or send us a direct message.'}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C6D18B] group-hover:text-white transition-colors">
                <span>{language === 'es' ? 'Visitar Facebook' : 'Visit Facebook Page'}</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </div>
        )}

        {/* External Profile Links Bar */}
        <div className="bg-[#2E291D] border border-[#827351]/40 rounded-xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#FAF9F4]">{sec.leaveReviewNote[language]}</p>
            <p className="text-sm text-[#EEECDF]/85 leading-relaxed">
              {language === 'es'
                ? 'Sirviendo a propietarios en Manatee, Sarasota y Charlotte Counties — Venice, Sarasota, Bradenton, Lakewood Ranch, North Port y alrededores.'
                : 'Serving property owners across Manatee, Sarasota & Charlotte Counties — Venice, Sarasota, Bradenton, Lakewood Ranch, North Port & beyond.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={TRAX_GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#596424] hover:bg-[#434C1A] border border-[#788535] text-white px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Google Business</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={TRAX_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#C8B994]/40 hover:border-[#C6D18B] text-[#EEECDF] hover:text-[#C6D18B] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
            <a
              href={TRAX_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#C8B994]/40 hover:border-[#C6D18B] text-[#EEECDF] hover:text-[#C6D18B] px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>Facebook</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

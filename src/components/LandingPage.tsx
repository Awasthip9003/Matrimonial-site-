import React, { useState } from 'react';
import {
  ArrowRight,
  HeartHandshake,
  Lock,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import {
  Copy,
  translateCity,
  translateCommunity,
  translateReligion,
  translateTongue,
} from '../i18n/translations';
import {
  FilterState,
  Gender,
  Language,
  Profile,
  Religion,
} from '../types/matrimony';
import {
  ALL_CITIES,
  ALL_RELIGIONS,
  ALL_TONGUES,
  DEFAULT_FILTERS,
} from '../utils/matchmaking';
import { PROFILES } from '../data/profiles';
import { PROFILE_PHOTOS } from '../data/profilePhotos';
import { getCastesForReligion } from '../data/religionsAndCastes';
import { MaharashtraLocationSelector } from './MaharashtraLocationSelector';
import { VerifiedBadge } from './VerifiedBadge';
import landingHeroImg from '../assets/images/landing_hero_ceremony_1796470033104.jpg';
import landingFamilyImg from '../assets/images/landing_family_meeting_1796470032198.jpg';
import landingCoupleOneImg from '../assets/images/landing_story_couple_one_1796470034296.jpg';
import landingCoupleTwoImg from '../assets/images/landing_story_couple_two_1796470034153.jpg';

interface LandingPageProps {
  lang: Language;
  copy: Copy;
  customProfiles?: Profile[];
  hasOwnProfile?: boolean;
  onChangeLang: (lang: Language) => void;
  onOpenAuth: (mode: 'user' | 'admin') => void;
  onOpenCreateProfile: () => void;
  onExploreProfiles: (initialFilters?: Partial<FilterState>, openProfile?: Profile) => void;
}

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
}

const EditorialImage: React.FC<ImageWithFallbackProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6EFE6] via-[#EFE5D8] to-[#E6D6C3] text-[#7A7168] p-6 ${className}`}
      >
        <HeartHandshake className="w-8 h-8 text-[#9F1239]/70 mb-2" />
        <span className="text-xs font-medium text-center max-w-[200px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const LandingPage: React.FC<LandingPageProps> = ({
  lang,
  copy,
  customProfiles = [],
  hasOwnProfile = false,
  onChangeLang,
  onOpenAuth,
  onOpenCreateProfile,
  onExploreProfiles,
}) => {
  const [lookingFor, setLookingFor] = useState<'all' | Gender>('bride');
  const [ageMin, setAgeMin] = useState<number>(22);
  const [ageMax, setAgeMax] = useState<number>(32);
  const [religion, setReligion] = useState<'' | Religion>('');
  const [community, setCommunity] = useState<string>('');
  const [motherTongue, setMotherTongue] = useState<string>('');
  const [district, setDistrict] = useState<string>('');
  const [taluka, setTaluka] = useState<string>('');
  const [village, setVillage] = useState<string>('');

  const featuredProfiles = [...customProfiles, ...PROFILES].slice(0, 4).map((p) => ({
    ...p,
    photoUrl: p.photoUrl ?? PROFILE_PHOTOS[p.id],
    photoProtected: PROFILE_PHOTOS[p.id] ? false : p.photoProtected,
  }));

  const ages = Array.from({ length: 20 }, (_, i) => 21 + i);

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onExploreProfiles({
      ...DEFAULT_FILTERS,
      lookingFor,
      ageMin,
      ageMax,
      religions: religion ? [religion] : [],
      communities: community ? [community] : [],
      motherTongues: motherTongue ? [motherTongue] : [],
      district,
      taluka,
      village,
    });
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1B18]">
      {/* Strictly 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E7E2DA] bg-white/95 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0"
          >
            {copy.brand}
          </a>

          {/* Zone 2: 4 Clean Single-Line Text Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#575049]">
            <button
              type="button"
              onClick={() => onExploreProfiles()}
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.landingNavBrowse}
            </button>
            <a
              href="#how-it-works"
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.landingNavHowItWorks}
            </a>
            <a
              href="#stories"
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.landingNavStories}
            </a>
            <a
              href="#features"
              className="hover:text-[#1E1B18] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.landingNavFeatures}
            </a>
          </nav>

          {/* Zone 3: 1 Primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth('user')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.landingNavRegisterFree}
            </button>
          </div>
        </div>
      </header>

      {/* Utility Strip below header */}
      <div className="border-b border-[#EFECE6] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs">
            <button
              type="button"
              onClick={onOpenCreateProfile}
              className="inline-flex items-center gap-1.5 font-semibold text-[#9F1239] hover:underline underline-offset-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{hasOwnProfile ? copy.editMyProfileBtn : copy.createProfileBtn}</span>
            </button>
            <span aria-hidden="true" className="text-[#CFC7BB]">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenAuth('user')}
              className="font-medium text-[#1E1B18] hover:text-[#9F1239] hover:underline underline-offset-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copy.memberLoginCta}
            </button>
            <span aria-hidden="true" className="text-[#CFC7BB]">
              ·
            </span>
            <button
              type="button"
              onClick={() => onOpenAuth('admin')}
              className="inline-flex items-center gap-1.5 font-medium text-[#575049] hover:text-[#9F1239] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#9F1239]" />
              <span>{copy.landingHeroAdminLink}</span>
            </button>
          </div>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center p-1 bg-[#F2EDE4] rounded-lg shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('mr')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'mr'
                  ? 'bg-white text-[#1E1B18] shadow-xs'
                  : 'text-[#575049] hover:text-[#1E1B18]'
              }`}
            >
              मराठी
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-white text-[#1E1B18] shadow-xs'
                  : 'text-[#575049] hover:text-[#1E1B18]'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Hero Split Section with Shaadi-style Quick Matchmaking Search */}
      <section className="bg-white border-b border-[#E7E2DA]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Copy + Quick Search Card */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1B18] leading-[1.15] text-balance">
                  {copy.landingHeroTitle}
                </h1>
                <p className="text-base text-[#575049] leading-relaxed max-w-xl">
                  {copy.landingHeroSubtitle}
                </p>
              </div>

              {/* Shaadi.com-style Quick Matchmaking Search Form */}
              <form
                onSubmit={handleQuickSearchSubmit}
                className="bg-[#FAF8F5] border border-[#E7E2DA] rounded-2xl p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-sans text-sm font-semibold text-[#1E1B18]">
                    {copy.quickSearchTitle}
                  </h2>
                  <button
                    type="button"
                    onClick={() => onExploreProfiles()}
                    className="text-xs font-medium text-[#9F1239] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copy.exploreAllProfiles}
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label
                      htmlFor="hero-looking-for"
                      className="block text-xs font-medium text-[#575049]"
                    >
                      {copy.quickSearchLookingFor}
                    </label>
                    <select
                      id="hero-looking-for"
                      value={lookingFor}
                      onChange={(e) => setLookingFor(e.target.value as 'all' | Gender)}
                      className="w-full px-3 py-2.5 text-sm bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239] cursor-pointer"
                    >
                      <option value="bride">{copy.bride}</option>
                      <option value="groom">{copy.groom}</option>
                      <option value="all">{copy.all}</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <span className="block text-xs font-medium text-[#575049]">
                      {copy.ageRange}
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        aria-label={copy.quickSearchAgeFrom}
                        value={ageMin}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setAgeMin(v);
                          setAgeMax((prev) => Math.max(v, prev));
                        }}
                        className="w-full px-2.5 py-2.5 text-sm bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9F1239] cursor-pointer"
                      >
                        {ages.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label={copy.quickSearchAgeTo}
                        value={ageMax}
                        onChange={(e) => {
                          const v = Number(e.target.value);
                          setAgeMax(v);
                          setAgeMin((prev) => Math.min(prev, v));
                        }}
                        className="w-full px-2.5 py-2.5 text-sm bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9F1239] cursor-pointer"
                      >
                        {ages.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:col-span-2">
                    <div className="space-y-1">
                      <label
                        htmlFor="hero-religion"
                        className="block text-xs font-medium text-[#575049]"
                      >
                        {copy.religionLabel}
                      </label>
                      <select
                        id="hero-religion"
                        value={religion}
                        onChange={(e) => {
                          const nextRel = e.target.value as '' | Religion;
                          setReligion(nextRel);
                          if (
                            community &&
                            nextRel &&
                            !getCastesForReligion(nextRel).includes(community)
                          ) {
                            setCommunity('');
                          }
                        }}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239] cursor-pointer"
                      >
                        <option value="">{copy.anyOption}</option>
                        {ALL_RELIGIONS.map((r) => (
                          <option key={r} value={r}>
                            {translateReligion(r, lang)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="hero-community"
                        className="block text-xs font-medium text-[#575049]"
                      >
                        {copy.communityLabel}
                      </label>
                      <select
                        id="hero-community"
                        value={community}
                        onChange={(e) => setCommunity(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239] cursor-pointer"
                      >
                        <option value="">{copy.anyOption}</option>
                        {getCastesForReligion(religion || undefined).map((c) => (
                          <option key={c} value={c}>
                            {translateCommunity(c, lang)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="hero-tongue"
                        className="block text-xs font-medium text-[#575049]"
                      >
                        {copy.motherTongueLabel}
                      </label>
                      <select
                        id="hero-tongue"
                        value={motherTongue}
                        onChange={(e) => setMotherTongue(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239] cursor-pointer"
                      >
                        <option value="">{copy.anyOption}</option>
                        {ALL_TONGUES.map((t) => (
                          <option key={t} value={t}>
                            {translateTongue(t, lang)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E7E2DA] space-y-2.5">
                  <MaharashtraLocationSelector
                    lang={lang}
                    copy={copy}
                    district={district}
                    taluka={taluka}
                    village={village}
                    allowAny
                    layout="row"
                    idPrefix="hero-mh"
                    onChange={({ district: nextD, taluka: nextT, village: nextV }) => {
                      setDistrict(nextD);
                      setTaluka(nextT);
                      setVillage(nextV);
                    }}
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Search className="w-4 h-4 shrink-0" />
                    <span>{copy.quickSearchCta}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Right Dominant Editorial Hero Image */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full lg:min-h-[460px] rounded-2xl overflow-hidden border border-[#E7E2DA]">
                <EditorialImage
                  src={landingHeroImg}
                  alt={copy.landingHeroCaption}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
                  <p className="text-sm font-medium text-white">
                    {copy.landingHeroCaption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Trust Metrics Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-[#E7E2DA]">
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1B18] tabular-nums">
                {copy.landingStat1Value}
              </p>
              <p className="text-xs sm:text-sm text-[#575049]">{copy.landingStat1Label}</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#9F1239] tabular-nums">
                {copy.landingStat2Value}
              </p>
              <p className="text-xs sm:text-sm text-[#575049]">{copy.landingStat2Label}</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#0F766E] tabular-nums">
                {copy.landingStat3Value}
              </p>
              <p className="text-xs sm:text-sm text-[#575049]">{copy.landingStat3Label}</p>
            </div>
            <div className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1B18] tabular-nums">
                {copy.landingStat4Value}
              </p>
              <p className="text-xs sm:text-sm text-[#575049]">{copy.landingStat4Label}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Verified Profiles Preview (Instant Browse like Shaadi.com) */}
      <section className="py-14 sm:py-16 border-b border-[#E7E2DA]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1B18]">
                {copy.featuredTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#575049]">
                {copy.featuredSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={onOpenCreateProfile}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{hasOwnProfile ? copy.editMyProfileBtn : copy.createProfileBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => onExploreProfiles()}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#9F1239] bg-white border border-[#FECDD3] hover:border-[#9F1239] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{copy.exploreAllProfiles}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProfiles.map((profile) => {
              const displayName = lang === 'mr' ? profile.nameMr : profile.name;
              const displayCity = translateCity(profile.city, lang);
              const displayProfession =
                lang === 'mr' ? profile.professionMr : profile.profession;
              const displayCommunity = translateCommunity(profile.community, lang);

              return (
                <article
                  key={profile.id}
                  onClick={() => onExploreProfiles(undefined, profile)}
                  className="group bg-white border border-[#E7E2DA] rounded-xl overflow-hidden flex flex-col cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#D5CEC3]"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#F3EFE8] overflow-hidden">
                    {profile.verified && (
                      <div className="absolute top-3 left-3 z-20">
                        <VerifiedBadge
                          compact
                          label={copy.verifiedText}
                          tooltipTitle={copy.verifiedTooltipTitle}
                          tooltipDesc={copy.verifiedTooltipDesc}
                        />
                      </div>
                    )}
                    {profile.photoUrl && !profile.photoProtected ? (
                      <EditorialImage
                        src={profile.photoUrl}
                        alt={displayName}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#EFE9DF] text-[#7A7168] text-xs p-4 text-center gap-1.5">
                        <Lock className="w-4 h-4 text-[#9F1239]" />
                        <span>{displayName}</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#7A7168]">
                      <span className="tabular-nums">{profile.code}</span>
                      <span className="font-medium text-[#9F1239]">
                        {profile.gender === 'bride' ? copy.bride : copy.groom}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#1E1B18] truncate">
                      {displayName}
                    </h3>
                    <p className="text-xs text-[#3D3731] tabular-nums truncate">
                      {profile.age} {copy.yearsShort} · {profile.heightLabel} · {displayCity}
                    </p>
                    <p className="text-xs font-medium text-[#1E1B18] truncate">
                      {displayProfession}
                    </p>
                    <p className="text-xs text-[#7A7168] truncate">
                      {displayCommunity} · {profile.degree}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Capabilities Asymmetric Bento Grid */}
      <section id="features" className="py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1B18] text-balance">
              {copy.landingFeaturesTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#575049] leading-relaxed">
              {copy.landingFeaturesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Marquee Capability Card (col-span-2) */}
            <div className="lg:col-span-2 bg-white border border-[#E7E2DA] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <SlidersHorizontal className="w-5 h-5 text-[#9F1239]" />
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#1E1B18]">
                    {copy.landingCap1Title}
                  </h3>
                  <p className="text-sm text-[#575049] leading-relaxed">
                    {copy.landingCap1Desc}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onExploreProfiles()}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9F1239] hover:underline cursor-pointer"
                  >
                    <span>{copy.exploreAllProfiles}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <div className="h-64 md:h-auto min-h-[260px]">
                <EditorialImage
                  src={landingFamilyImg}
                  alt={copy.landingCap1Title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Companion Capability Card */}
            <div className="bg-white border border-[#E7E2DA] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <ShieldCheck className="w-5 h-5 text-[#0F766E]" />
                <h3 className="font-display text-xl font-semibold text-[#1E1B18]">
                  {copy.landingCap2Title}
                </h3>
                <p className="text-sm text-[#575049] leading-relaxed">
                  {copy.landingCap2Desc}
                </p>
              </div>
            </div>

            {/* Row 2 Capabilities */}
            <div id="trust" className="bg-white border border-[#E7E2DA] rounded-2xl p-6 sm:p-8 space-y-3">
              <Lock className="w-5 h-5 text-[#9F1239]" />
              <h3 className="font-display text-xl font-semibold text-[#1E1B18]">
                {copy.landingCap3Title}
              </h3>
              <p className="text-sm text-[#575049] leading-relaxed">
                {copy.landingCap3Desc}
              </p>
            </div>

            <div className="lg:col-span-2 bg-white border border-[#E7E2DA] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <Sparkles className="w-5 h-5 text-[#9F1239]" />
                <h3 className="font-display text-xl font-semibold text-[#1E1B18]">
                  {copy.landingCap4Title}
                </h3>
                <p className="text-sm text-[#575049] leading-relaxed">
                  {copy.landingCap4Desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenAuth('user')}
                className="px-4 py-2.5 text-xs font-semibold border border-[#DED7CC] hover:border-[#9F1239] text-[#1E1B18] hover:text-[#9F1239] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
              >
                {copy.landingNavRegisterFree}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white border-y border-[#E7E2DA] py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1B18]">
            {copy.landingHowTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-2 pt-4 border-t border-[#E7E2DA]">
              <h3 className="font-sans text-base font-semibold text-[#1E1B18]">
                {copy.landingStep1Title}
              </h3>
              <p className="text-sm text-[#575049] leading-relaxed">
                {copy.landingStep1Desc}
              </p>
            </div>
            <div className="space-y-2 pt-4 border-t border-[#E7E2DA]">
              <h3 className="font-sans text-base font-semibold text-[#1E1B18]">
                {copy.landingStep2Title}
              </h3>
              <p className="text-sm text-[#575049] leading-relaxed">
                {copy.landingStep2Desc}
              </p>
            </div>
            <div className="space-y-2 pt-4 border-t border-[#E7E2DA]">
              <h3 className="font-sans text-base font-semibold text-[#1E1B18]">
                {copy.landingStep3Title}
              </h3>
              <p className="text-sm text-[#575049] leading-relaxed">
                {copy.landingStep3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Success Stories */}
      <section id="stories" className="py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1E1B18]">
              {copy.landingStoriesTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#575049]">
              {copy.landingStoriesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="bg-white border border-[#E7E2DA] rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <EditorialImage
                  src={landingCoupleOneImg}
                  alt={copy.landingStory1Names}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3">
                <div className="text-xs text-[#7A7168]">
                  <span>{copy.landingStory1Meta}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1E1B18]">
                  {copy.landingStory1Names}
                </h3>
                <p className="text-sm text-[#575049] leading-relaxed">
                  “{copy.landingStory1Quote}”
                </p>
              </div>
            </article>

            <article className="bg-white border border-[#E7E2DA] rounded-2xl overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <EditorialImage
                  src={landingCoupleTwoImg}
                  alt={copy.landingStory2Names}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3">
                <div className="text-xs text-[#7A7168]">
                  <span>{copy.landingStory2Meta}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-[#1E1B18]">
                  {copy.landingStory2Names}
                </h3>
                <p className="text-sm text-[#575049] leading-relaxed">
                  “{copy.landingStory2Quote}”
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Shaadi-style Browse by City, Community & Mother Tongue Directory */}
      <section className="bg-white border-t border-[#E7E2DA] py-14">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl font-semibold text-[#1E1B18]">
              {copy.directoryTitle}
            </h2>
            <p className="text-sm text-[#575049]">{copy.directorySubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7168]">
                {copy.directoryByCity}
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {ALL_CITIES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => onExploreProfiles({ cities: [c] })}
                    className="text-[#3D3731] hover:text-[#9F1239] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {translateCity(c, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7168]">
                {copy.directoryByCommunity}
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {[
                  'Maratha',
                  'Rajput',
                  'Brahmin',
                  'Kunbi',
                  'Mali',
                  'Lingayat',
                  'CKP',
                  'Dhangar',
                  'Sunni',
                  'Shaikh',
                  'Digambar',
                  'Shwetambar',
                  'Navayana',
                  'Roman Catholic',
                  'Khatri',
                ].map((comm) => (
                  <button
                    key={comm}
                    type="button"
                    onClick={() => onExploreProfiles({ communities: [comm] })}
                    className="text-[#3D3731] hover:text-[#9F1239] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {translateCommunity(comm, lang)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7168]">
                {copy.directoryByTongue}
              </h3>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {ALL_TONGUES.map((tongue) => (
                  <button
                    key={tongue}
                    type="button"
                    onClick={() => onExploreProfiles({ motherTongues: [tongue] })}
                    className="text-[#3D3731] hover:text-[#9F1239] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {translateTongue(tongue, lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Conversion Banner */}
      <section className="bg-[#1E1B18] text-white py-14 sm:py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white text-balance">
              {copy.landingCtaTitle}
            </h2>
            <p className="text-sm text-[#D6CFC7] leading-relaxed">
              {copy.landingCtaDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onExploreProfiles()}
              className="px-5 py-3 text-sm font-semibold border border-[#575049] hover:border-white text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copy.landingNavBrowse}
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth('user')}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold bg-[#9F1239] hover:bg-[#BE123C] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{copy.landingCtaButton}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E7E2DA] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7168]">
          <p>
            <span className="font-display text-sm font-semibold text-[#1E1B18] mr-2">
              {copy.brand}
            </span>
            © 2026 · Developed by Awasthi Pradeep ·{' '}
            <a
              href="https://awasthip9003.github.io/Matrimonial-site-/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9F1239] hover:underline"
            >
              awasthip9003.github.io/Matrimonial-site-/
            </a>
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onExploreProfiles()}
              className="hover:text-[#1E1B18] cursor-pointer"
            >
              {copy.landingNavBrowse}
            </button>
            <a href="#stories" className="hover:text-[#1E1B18]">
              {copy.landingNavStories}
            </a>
            <button
              type="button"
              onClick={() => onOpenAuth('user')}
              className="hover:text-[#1E1B18] cursor-pointer"
            >
              {copy.landingNavLogin}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

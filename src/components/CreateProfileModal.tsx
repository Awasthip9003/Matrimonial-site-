import React, { useRef, useState } from 'react';
import { Camera, Check, FileDown, Trash2, Upload, X } from 'lucide-react';
import {
  Copy,
  translateCity,
  translateCommunity,
  translateDiet,
  translateEducation,
  translateMaritalStatus,
  translateOccupation,
  translateReligion,
  translateTongue,
} from '../i18n/translations';
import {
  DietType,
  EducationCategory,
  Gender,
  Language,
  MaritalStatus,
  OccupationCategory,
  Profile,
  Religion,
} from '../types/matrimony';
import { compressProfilePhoto } from '../utils/imageUpload';
import { downloadProfileBiodataPdf } from '../utils/biodataPdf';
import {
  translateDistrict,
  translateTaluka,
  translateVillage,
} from '../data/maharashtraLocations';
import { getCastesForReligion } from '../data/religionsAndCastes';
import { MaharashtraLocationSelector } from './MaharashtraLocationSelector';
import {
  ALL_CITIES,
  ALL_DIETS,
  ALL_EDUCATION,
  ALL_MARITAL_STATUSES,
  ALL_OCCUPATIONS,
  ALL_RELIGIONS,
  ALL_TONGUES,
  HEIGHT_OPTIONS,
} from '../utils/matchmaking';

interface CreateProfileModalProps {
  lang: Language;
  copy: Copy;
  existingProfile?: Profile | null;
  defaultName?: string;
  onSaveProfile: (profile: Profile) => void;
  onBiodataDownloaded?: () => void;
  onClose: () => void;
}

export const CreateProfileModal: React.FC<CreateProfileModalProps> = ({
  lang,
  copy,
  existingProfile,
  defaultName = '',
  onSaveProfile,
  onBiodataDownloaded,
  onClose,
}) => {
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [pdfDownloading, setPdfDownloading] = useState(false);

  const [photoUrl, setPhotoUrl] = useState<string>(existingProfile?.photoUrl ?? '');
  const [showPhotoPublicly, setShowPhotoPublicly] = useState<boolean>(
    existingProfile ? !existingProfile.photoProtected : true
  );
  const [photoUploading, setPhotoUploading] = useState(false);
  const [photoError, setPhotoError] = useState('');

  const [name, setName] = useState(existingProfile?.name ?? defaultName);
  const [gender, setGender] = useState<Gender>(existingProfile?.gender ?? 'groom');
  const [age, setAge] = useState<number>(existingProfile?.age ?? 27);
  const [birthDate, setBirthDate] = useState<string>(
    existingProfile?.birthDate ?? '1999-05-15'
  );
  const [birthTime, setBirthTime] = useState<string>(
    existingProfile?.birthTime ?? '08:30'
  );
  const [birthPlace, setBirthPlace] = useState<string>(
    existingProfile?.birthPlace ?? ''
  );
  const [heightCm, setHeightCm] = useState<number>(existingProfile?.heightCm ?? 175);
  const [city, setCity] = useState<string>(existingProfile?.city ?? 'Pune');
  const [district, setDistrict] = useState<string>(existingProfile?.district ?? '');
  const [taluka, setTaluka] = useState<string>(existingProfile?.taluka ?? '');
  const [village, setVillage] = useState<string>(existingProfile?.village ?? '');
  const [religion, setReligion] = useState<Religion>(existingProfile?.religion ?? 'Hindu');
  const initialCastes = getCastesForReligion(existingProfile?.religion ?? 'Hindu');
  const existingComm = existingProfile?.community ?? 'Maratha';
  const isInitialCustomCaste =
    Boolean(existingProfile?.community) && !initialCastes.includes(existingComm);
  const [community, setCommunity] = useState<string>(
    isInitialCustomCaste ? '__OTHER__' : existingComm
  );
  const [customCommunity, setCustomCommunity] = useState<string>(
    isInitialCustomCaste ? existingComm : ''
  );
  const [motherTongue, setMotherTongue] = useState<string>(
    existingProfile?.motherTongue ?? 'Marathi'
  );
  const [maritalStatus, setMaritalStatus] = useState<MaritalStatus>(
    existingProfile?.maritalStatus ?? 'Never Married'
  );
  const [diet, setDiet] = useState<DietType>(existingProfile?.diet ?? 'Vegetarian');

  const [educationCategory, setEducationCategory] = useState<EducationCategory>(
    existingProfile?.educationCategory ?? 'Engineering & Tech'
  );
  const [degree, setDegree] = useState<string>(
    existingProfile?.degree ?? 'B.E. (Computer Engineering)'
  );
  const [university, setUniversity] = useState<string>(
    existingProfile?.university ?? 'Savitribai Phule Pune University'
  );
  const [occupationCategory, setOccupationCategory] = useState<OccupationCategory>(
    existingProfile?.occupationCategory ?? 'Technology & Engineering'
  );
  const [profession, setProfession] = useState<string>(
    existingProfile?.profession ?? 'Software Engineer'
  );
  const [company, setCompany] = useState<string>(existingProfile?.company ?? '');
  const [annualIncomeLakh, setAnnualIncomeLakh] = useState<number>(
    existingProfile?.annualIncomeLakh ?? 18
  );

  const [familyType, setFamilyType] = useState<'Nuclear' | 'Joint'>(
    existingProfile?.familyType ?? 'Nuclear'
  );
  const [fatherOccupation, setFatherOccupation] = useState<string>(
    existingProfile?.fatherOccupation ?? ''
  );
  const [motherOccupation, setMotherOccupation] = useState<string>(
    existingProfile?.motherOccupation ?? ''
  );
  const [siblings, setSiblings] = useState<string>(existingProfile?.siblings ?? '');
  const [rashi, setRashi] = useState<string>(existingProfile?.horoscope.rashi ?? 'Vrishabha');
  const [nakshatra, setNakshatra] = useState<string>(
    existingProfile?.horoscope.nakshatra ?? 'Rohini'
  );
  const [manglik, setManglik] = useState<'No' | 'Yes' | 'Anshik'>(
    existingProfile?.horoscope.manglik ?? 'No'
  );
  const [hobbiesText, setHobbiesText] = useState<string>(
    existingProfile?.hobbies.join(', ') ?? 'Reading, Travel, Music'
  );
  const [bio, setBio] = useState<string>(existingProfile?.bio ?? '');
  const [partnerExpectation, setPartnerExpectation] = useState<string>(
    existingProfile?.partnerExpectation ?? ''
  );

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    setPhotoUploading(true);
    try {
      const result = await compressProfilePhoto(file);
      setPhotoUrl(result.dataUrl);
      setShowPhotoPublicly(true);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'INVALID_IMAGE_TYPE') {
        setPhotoError(copy.photoUploadErrorType);
      } else if (code === 'FILE_TOO_LARGE') {
        setPhotoError(copy.photoUploadErrorSize);
      } else {
        setPhotoError(copy.photoUploadErrorType);
      }
    } finally {
      setPhotoUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const buildProfileData = (cleanName: string): Profile => {
    const matchedHeight =
      HEIGHT_OPTIONS.find((h) => h.cm === heightCm) ??
      HEIGHT_OPTIONS.reduce((prev, curr) =>
        Math.abs(curr.cm - heightCm) < Math.abs(prev.cm - heightCm) ? curr : prev
      );

    const parsedHobbies = hobbiesText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const cleanCity = city.trim() || district.trim() || 'Pune';
    const distMr = translateDistrict(district, 'mr');
    const talMr = translateTaluka(district, taluka, 'mr');
    const vilMr = translateVillage(district, taluka, village, 'mr');
    const cleanNativeEn =
      [village, taluka, district].filter(Boolean).join(', ') || cleanCity;
    const cleanNativeMr =
      [vilMr, talMr, distMr].filter(Boolean).join(', ') || translateCity(cleanCity, 'mr');
    const cleanProf = profession.trim() || 'Working Professional';
    const cleanBio =
      bio.trim() ||
      (lang === 'mr'
        ? `${cleanNativeMr} येथील सुसंस्कृत कुटुंबातील सदस्य.`
        : `From ${cleanNativeEn}, working in ${cleanCity} and looking for a thoughtful partnership.`);
    const cleanExp =
      partnerExpectation.trim() ||
      (lang === 'mr'
        ? 'सुशिक्षित, मनमिळाऊ व कुटुंबवत्सल जोडीदाराची अपेक्षा.'
        : 'Seeking a warm, educated partner who values family and mutual respect.');

    return {
      id: existingProfile?.id ?? `user-${Date.now()}`,
      code:
        existingProfile?.code ??
        `SP-${Math.floor(1500 + Math.random() * 450)}`,
      name: cleanName,
      nameMr: cleanName,
      gender,
      age,
      birthDate: birthDate.trim() || undefined,
      birthTime: birthTime.trim() || undefined,
      birthPlace: birthPlace.trim() || cleanNativeEn || cleanCity,
      birthPlaceMr: birthPlace.trim() || cleanNativeMr || translateCity(cleanCity, 'mr'),
      heightCm: matchedHeight.cm,
      heightLabel: matchedHeight.label,
      city: cleanCity,
      cityMr: translateCity(cleanCity, 'mr'),
      district: district || undefined,
      districtMr: distMr || undefined,
      taluka: taluka || undefined,
      talukaMr: talMr || undefined,
      village: village || undefined,
      villageMr: vilMr || undefined,
      state: 'Maharashtra',
      nativePlace: cleanNativeEn,
      nativePlaceMr: cleanNativeMr,
      religion,
      religionMr: translateReligion(religion, 'mr'),
      community:
        (community === '__OTHER__' ? customCommunity.trim() : community) || 'Other',
      communityMr: translateCommunity(
        (community === '__OTHER__' ? customCommunity.trim() : community) || 'Other',
        'mr'
      ),
      motherTongue,
      motherTongueMr: translateTongue(motherTongue, 'mr'),
      maritalStatus,
      diet,
      educationCategory,
      degree: degree.trim() || 'Graduate',
      university: university.trim() || 'Pune University',
      occupationCategory,
      profession: cleanProf,
      professionMr: cleanProf,
      company: company.trim() || (lang === 'mr' ? 'खाजगी क्षेत्र' : 'Private Sector'),
      annualIncomeLakh,
      incomeLabel: `₹${annualIncomeLakh} LPA`,
      incomeLabelMr: `₹${annualIncomeLakh} लाख वार्षिक`,
      verified: true,
      photoUrl: photoUrl || undefined,
      photoProtected: photoUrl ? !showPhotoPublicly : true,
      familyType,
      fatherOccupation:
        fatherOccupation.trim() || (lang === 'mr' ? 'व्यवसाय / नोकरी' : 'Business / Service'),
      fatherOccupationMr:
        fatherOccupation.trim() || 'व्यवसाय / नोकरी',
      motherOccupation:
        motherOccupation.trim() || (lang === 'mr' ? 'गृहिणी' : 'Homemaker'),
      motherOccupationMr:
        motherOccupation.trim() || 'गृहिणी',
      siblings:
        siblings.trim() || (lang === 'mr' ? '१ भावंड' : '1 Sibling'),
      siblingsMr: siblings.trim() || '१ भावंड',
      horoscope: {
        rashi: rashi.trim() || 'Vrishabha',
        rashiMr: rashi.trim() || 'वृषभ',
        nakshatra: nakshatra.trim() || 'Rohini',
        nakshatraMr: nakshatra.trim() || 'रोहिणी',
        manglik,
      },
      hobbies: parsedHobbies.length > 0 ? parsedHobbies : ['Reading', 'Travel'],
      hobbiesMr: parsedHobbies.length > 0 ? parsedHobbies : ['वाचन', 'प्रवास'],
      bio: cleanBio,
      bioMr: cleanBio,
      partnerExpectation: cleanExp,
      partnerExpectationMr: cleanExp,
      createdDaysAgo: 0,
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 2) return;
    onSaveProfile(buildProfileData(cleanName));
  };

  const handleDownloadPdf = async () => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return;
    }
    const cleanName = name.trim();
    if (cleanName.length < 2) return;
    setPdfDownloading(true);
    try {
      await downloadProfileBiodataPdf(buildProfileData(cleanName), lang, {
        includeProtectedPhoto: true,
      });
      onBiodataDownloaded?.();
    } finally {
      setPdfDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-profile-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#FAF8F5] border border-[#E7E2DA] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#E7E2DA] px-6 py-4 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <h2
              id="create-profile-modal-title"
              className="font-display text-xl sm:text-2xl font-semibold text-[#1E1B18]"
            >
              {existingProfile ? copy.editProfileTitle : copy.createProfileTitle}
            </h2>
            <p className="text-xs text-[#575049]">{copy.createProfileSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="p-1.5 rounded-lg text-[#575049] hover:text-[#1E1B18] hover:bg-[#ECE7DF] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Photo Upload Card */}
          <div className="bg-white border border-[#E7E2DA] rounded-xl p-5 flex flex-col sm:flex-row items-center gap-6">
            <div className="w-36 aspect-[3/4] rounded-xl overflow-hidden bg-[#F3EFE8] border border-[#DED7CC] shrink-0 flex items-center justify-center">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt={name || copy.photoUploadLabel}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-4 text-center text-[#7A7168] space-y-2">
                  <Camera className="w-7 h-7 text-[#9F1239]/70" />
                  <span className="text-[11px] leading-snug">
                    {copy.photoUploadHint}
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 space-y-3 text-center sm:text-left">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#1E1B18]">
                  {copy.photoUploadLabel}
                </h3>
                <p className="text-xs text-[#575049]">{copy.photoUploadHint}</p>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => void handleFileSelected(e)}
                className="hidden"
              />

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <button
                  type="button"
                  disabled={photoUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>
                    {photoUploading
                      ? copy.authSubmitting
                      : photoUrl
                        ? copy.photoUploadChangeBtn
                        : copy.photoUploadSelectBtn}
                  </span>
                </button>

                {photoUrl && (
                  <button
                    type="button"
                    onClick={() => setPhotoUrl('')}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#575049] hover:text-[#9F1239] border border-[#DED7CC] rounded-lg cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{copy.photoUploadRemoveBtn}</span>
                  </button>
                )}
              </div>

              {photoUrl && (
                <label className="inline-flex items-center gap-2 text-xs text-[#3D3731] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={showPhotoPublicly}
                    onChange={(e) => setShowPhotoPublicly(e.target.checked)}
                    className="rounded border-[#CFC7BB] text-[#9F1239] focus:ring-[#9F1239]"
                  />
                  <span>{copy.photoPublicToggleLabel}</span>
                </label>
              )}

              {photoError && (
                <p className="text-xs font-medium text-[#9F1239]">{photoError}</p>
              )}
            </div>
          </div>

          {/* Basic Personal Information */}
          <section className="bg-white border border-[#E7E2DA] rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7168]">
              {copy.aboutSection}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label htmlFor="cp-name" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.authNameLabel}
                </label>
                <input
                  id="cp-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.authNamePlaceholder}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                />
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-semibold text-[#3D3731]">
                  {copy.regProfileGenderLabel}
                </span>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2EDE4] rounded-lg">
                  {(['bride', 'groom'] as Gender[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setGender(opt)}
                      className={`py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        gender === opt
                          ? 'bg-white text-[#1E1B18] shadow-xs'
                          : 'text-[#575049] hover:text-[#1E1B18]'
                      }`}
                    >
                      {opt === 'bride' ? copy.bride : copy.groom}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label htmlFor="cp-age" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.regAgeLabel}
                </label>
                <input
                  id="cp-age"
                  type="number"
                  required
                  min={21}
                  max={60}
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="cp-height" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.heightCmLabel}
                </label>
                <select
                  id="cp-height"
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                >
                  {HEIGHT_OPTIONS.map((h) => (
                    <option key={h.cm} value={h.cm}>
                      {h.label} ({h.cm} cm)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="cp-city" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.cityLabel}
                </label>
                <select
                  id="cp-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                >
                  {ALL_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {translateCity(c, lang)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 border-t border-[#EFECE6] space-y-2">
              <p className="text-xs font-semibold text-[#9F1239]">
                {copy.mhLocationSection}
              </p>
              <MaharashtraLocationSelector
                lang={lang}
                copy={copy}
                district={district}
                taluka={taluka}
                village={village}
                required
                idPrefix="cp-mh"
                onChange={({ district: nextD, taluka: nextT, village: nextV }) => {
                  setDistrict(nextD);
                  setTaluka(nextT);
                  setVillage(nextV);
                  if (nextD && ALL_CITIES.includes(nextD)) {
                    setCity(nextD);
                  }
                }}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              <div className="space-y-1">
                <label htmlFor="cp-religion" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.religionLabel}
                </label>
                <select
                  id="cp-religion"
                  value={religion}
                  onChange={(e) => {
                    const nextRel = e.target.value as Religion;
                    setReligion(nextRel);
                    const nextCastes = getCastesForReligion(nextRel);
                    if (community !== '__OTHER__' && !nextCastes.includes(community)) {
                      setCommunity(nextCastes[0] ?? '__OTHER__');
                    }
                  }}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  {ALL_RELIGIONS.map((r) => (
                    <option key={r} value={r}>
                      {translateReligion(r, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="cp-community" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.communityLabel}
                </label>
                <select
                  id="cp-community"
                  value={community}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCommunity(val);
                    if (val !== '__OTHER__') {
                      setCustomCommunity('');
                    }
                  }}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  {getCastesForReligion(religion).map((c) => (
                    <option key={c} value={c}>
                      {translateCommunity(c, lang)}
                    </option>
                  ))}
                  <option value="__OTHER__">{copy.otherCasteOption}</option>
                </select>
                {community === '__OTHER__' && (
                  <input
                    id="cp-community-custom"
                    type="text"
                    required
                    maxLength={64}
                    value={customCommunity}
                    onChange={(e) => setCustomCommunity(e.target.value)}
                    placeholder={copy.customCastePlaceholder}
                    className="mt-1.5 w-full px-2.5 py-1.5 text-xs bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                  />
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="cp-tongue" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.motherTongueLabel}
                </label>
                <select
                  id="cp-tongue"
                  value={motherTongue}
                  onChange={(e) => setMotherTongue(e.target.value)}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  {ALL_TONGUES.map((t) => (
                    <option key={t} value={t}>
                      {translateTongue(t, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="cp-marital" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.maritalStatusLabel}
                </label>
                <select
                  id="cp-marital"
                  value={maritalStatus}
                  onChange={(e) => setMaritalStatus(e.target.value as MaritalStatus)}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  {ALL_MARITAL_STATUSES.map((m) => (
                    <option key={m} value={m}>
                      {translateMaritalStatus(m, lang)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1 col-span-2 sm:col-span-1">
                <label htmlFor="cp-diet" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.dietLabel}
                </label>
                <select
                  id="cp-diet"
                  value={diet}
                  onChange={(e) => setDiet(e.target.value as DietType)}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  {ALL_DIETS.map((d) => (
                    <option key={d} value={d}>
                      {translateDiet(d, lang)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="cp-bio" className="block text-xs font-semibold text-[#3D3731]">
                {copy.bioLabel}
              </label>
              <textarea
                id="cp-bio"
                rows={2}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder={copy.bioPlaceholder}
                className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
              />
            </div>
          </section>

          {/* Education & Career */}
          <section className="bg-white border border-[#E7E2DA] rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7168]">
              {copy.careerSection}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label htmlFor="cp-edu-cat" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.educationLabel}
                </label>
                <select
                  id="cp-edu-cat"
                  value={educationCategory}
                  onChange={(e) =>
                    setEducationCategory(e.target.value as EducationCategory)
                  }
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  {ALL_EDUCATION.map((ed) => (
                    <option key={ed} value={ed}>
                      {translateEducation(ed, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-degree" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.regEducationLabel}
                </label>
                <input
                  id="cp-degree"
                  type="text"
                  value={degree}
                  onChange={(e) => setDegree(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-uni" className="block text-xs font-semibold text-[#3D3731]">
                  {lang === 'mr' ? 'विद्यापीठ / संस्था' : 'University'}
                </label>
                <input
                  id="cp-uni"
                  type="text"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label htmlFor="cp-occ-cat" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.occupationLabel}
                </label>
                <select
                  id="cp-occ-cat"
                  value={occupationCategory}
                  onChange={(e) =>
                    setOccupationCategory(e.target.value as OccupationCategory)
                  }
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  {ALL_OCCUPATIONS.map((occ) => (
                    <option key={occ} value={occ}>
                      {translateOccupation(occ, lang)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-prof" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.authProfessionPlaceholder}
                </label>
                <input
                  id="cp-prof"
                  type="text"
                  required
                  value={profession}
                  onChange={(e) => setProfession(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-comp" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.companyLabel}
                </label>
                <input
                  id="cp-comp"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-income" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.annualIncomeLakhLabel}
                </label>
                <input
                  id="cp-income"
                  type="number"
                  min={1}
                  max={250}
                  value={annualIncomeLakh}
                  onChange={(e) => setAnnualIncomeLakh(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18]"
                />
              </div>
            </div>
          </section>

          {/* Family, Birth & Horoscope */}
          <section className="bg-white border border-[#E7E2DA] rounded-xl p-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A7168]">
              {copy.familySection} · {copy.birthDetailsSection}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-2 border-b border-[#EFECE6]">
              <div className="space-y-1">
                <label htmlFor="cp-birth-date" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.birthDateLabel}
                </label>
                <input
                  id="cp-birth-date"
                  type="date"
                  value={birthDate}
                  onChange={(e) => {
                    const val = e.target.value;
                    setBirthDate(val);
                    const y = Number(val.split('-')[0]);
                    if (y > 1950 && y < new Date().getFullYear() - 17) {
                      const computedAge = new Date().getFullYear() - y;
                      if (computedAge >= 18 && computedAge <= 65) {
                        setAge(computedAge);
                      }
                    }
                  }}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-birth-time" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.birthTimeLabel}
                </label>
                <input
                  id="cp-birth-time"
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-birth-place" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.birthPlaceLabel}
                </label>
                <input
                  id="cp-birth-place"
                  type="text"
                  maxLength={80}
                  value={birthPlace}
                  onChange={(e) => setBirthPlace(e.target.value)}
                  placeholder={copy.birthPlacePlaceholder}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="cp-father" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.fatherLabel}
                </label>
                <input
                  id="cp-father"
                  type="text"
                  value={fatherOccupation}
                  onChange={(e) => setFatherOccupation(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-mother" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.motherLabel}
                </label>
                <input
                  id="cp-mother"
                  type="text"
                  value={motherOccupation}
                  onChange={(e) => setMotherOccupation(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-siblings" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.siblingsLabel}
                </label>
                <input
                  id="cp-siblings"
                  type="text"
                  value={siblings}
                  onChange={(e) => setSiblings(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-fam-type" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.familyTypeLabel}
                </label>
                <select
                  id="cp-fam-type"
                  value={familyType}
                  onChange={(e) => setFamilyType(e.target.value as 'Nuclear' | 'Joint')}
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  <option value="Nuclear">
                    {lang === 'mr' ? 'विभक्त कुटुंब' : 'Nuclear'}
                  </option>
                  <option value="Joint">
                    {lang === 'mr' ? 'एकत्र कुटुंब' : 'Joint'}
                  </option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label htmlFor="cp-rashi" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.rashiLabel}
                </label>
                <input
                  id="cp-rashi"
                  type="text"
                  value={rashi}
                  onChange={(e) => setRashi(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-nakshatra" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.nakshatraLabel}
                </label>
                <input
                  id="cp-nakshatra"
                  type="text"
                  value={nakshatra}
                  onChange={(e) => setNakshatra(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-manglik" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.manglikLabel}
                </label>
                <select
                  id="cp-manglik"
                  value={manglik}
                  onChange={(e) =>
                    setManglik(e.target.value as 'No' | 'Yes' | 'Anshik')
                  }
                  className="w-full px-2.5 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                >
                  <option value="No">{lang === 'mr' ? 'नाही' : 'No'}</option>
                  <option value="Anshik">{lang === 'mr' ? 'अंशिक' : 'Anshik'}</option>
                  <option value="Yes">{lang === 'mr' ? 'आहे' : 'Yes'}</option>
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="cp-hobbies" className="block text-xs font-semibold text-[#3D3731]">
                  {copy.hobbiesLabel}
                </label>
                <input
                  id="cp-hobbies"
                  type="text"
                  value={hobbiesText}
                  onChange={(e) => setHobbiesText(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="cp-exp" className="block text-xs font-semibold text-[#3D3731]">
                {copy.partnerExpectationSection}
              </label>
              <textarea
                id="cp-exp"
                rows={2}
                value={partnerExpectation}
                onChange={(e) => setPartnerExpectation(e.target.value)}
                placeholder={copy.partnerExpPlaceholder}
                className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
              />
            </div>
          </section>

          {/* Footer Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={pdfDownloading}
              onClick={() => void handleDownloadPdf()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#1E1B18] bg-white border border-[#DED7CC] hover:border-[#9F1239] hover:text-[#9F1239] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
            >
              <FileDown className="w-4 h-4" />
              <span>
                {pdfDownloading ? copy.downloadingPdfBtn : copy.downloadBiodataPdfBtn}
              </span>
            </button>

            <div className="flex items-center gap-3 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-medium text-[#575049] hover:text-[#1E1B18] cursor-pointer whitespace-nowrap shrink-0"
              >
                {copy.close}
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Check className="w-4 h-4" />
                <span>{copy.saveMyProfileBtn}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

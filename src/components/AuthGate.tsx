import React, { useEffect, useRef, useState } from 'react';
import { signInWithPopup, type User as FirebaseUser } from 'firebase/auth';
import {
  ArrowLeft,
  Camera,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import { auth, googleProvider } from '../firebase';
import {
  Copy,
  translateCity,
  translateCommunity,
  translateReligion,
  translateTongue,
} from '../i18n/translations';
import {
  createUserBundleInDb,
  DbUserBundle,
  fetchUserBundle,
} from '../services/firestoreService';
import {
  Gender,
  Language,
  PartnerPreferences,
  Profile,
  Religion,
} from '../types/matrimony';
import { compressProfilePhoto } from '../utils/imageUpload';
import {
  translateDistrict,
  translateTaluka,
  translateVillage,
} from '../data/maharashtraLocations';
import { getCastesForReligion } from '../data/religionsAndCastes';
import { MaharashtraLocationSelector } from './MaharashtraLocationSelector';
import {
  ALL_CITIES,
  ALL_RELIGIONS,
  ALL_TONGUES,
  DEFAULT_PREFERENCES,
  HEIGHT_OPTIONS,
} from '../utils/matchmaking';

export interface AuthUser {
  uid: string;
  name: string;
  email: string;
  lookingFor: 'all' | Gender;
  role: 'user' | 'admin';
}

interface StoredLocalMember {
  uid: string;
  name: string;
  email: string;
  password: string;
  city: string;
  district?: string;
  taluka?: string;
  village?: string;
  profession: string;
  age: number;
  birthDate?: string;
  birthTime?: string;
  birthPlace?: string;
  ownGender: Gender;
  lookingFor: 'all' | Gender;
  degree: string;
  heightCm: number;
  religion: Religion;
  community: string;
  motherTongue: string;
  annualIncomeLakh: number;
  bio: string;
  partnerExpectation: string;
  photoUrl?: string;
  showPhotoPublicly: boolean;
}

const LOCAL_MEMBERS_KEY = 'saptapadi_local_members_v1';
const LOCAL_CUSTOM_PROFILES_KEY = 'saptapadi_custom_profiles_v1';

function readLocalMembers(): StoredLocalMember[] {
  try {
    const raw = localStorage.getItem(LOCAL_MEMBERS_KEY);
    return raw ? (JSON.parse(raw) as StoredLocalMember[]) : [];
  } catch {
    return [];
  }
}

function saveLocalMembers(members: StoredLocalMember[]): void {
  try {
    localStorage.setItem(LOCAL_MEMBERS_KEY, JSON.stringify(members));
  } catch {
    // ignore storage quota errors
  }
}

function appendCustomProfile(member: StoredLocalMember): void {
  try {
    const raw = localStorage.getItem(LOCAL_CUSTOM_PROFILES_KEY);
    const existing = raw ? (JSON.parse(raw) as Profile[]) : [];
    const filtered = existing.filter((p) => p.id !== member.uid);
    const matchedHeight =
      HEIGHT_OPTIONS.find((h) => h.cm === member.heightCm) ??
      HEIGHT_OPTIONS[Math.floor(HEIGHT_OPTIONS.length / 2)];
    const cleanBio =
      member.bio.trim() ||
      `${member.city} — ${member.profession || 'Working Professional'}`;
    const cleanExp =
      member.partnerExpectation.trim() ||
      'Educated, warm, and family-oriented life partner.';

    const dist = member.district || '';
    const tal = member.taluka || '';
    const vil = member.village || '';
    const distMr = translateDistrict(dist, 'mr');
    const talMr = translateTaluka(dist, tal, 'mr');
    const vilMr = translateVillage(dist, tal, vil, 'mr');
    const nativeEn = [vil, tal, dist].filter(Boolean).join(', ') || member.city;
    const nativeMr = [vilMr, talMr, distMr].filter(Boolean).join(', ') || translateCity(member.city, 'mr');

    const newProfile: Profile = {
      id: member.uid,
      code: `SP-${Math.floor(1400 + Math.random() * 500)}`,
      name: member.name,
      nameMr: member.name,
      gender: member.ownGender,
      age: member.age,
      birthDate: member.birthDate || undefined,
      birthTime: member.birthTime || undefined,
      birthPlace: member.birthPlace || nativeEn || member.city,
      birthPlaceMr: member.birthPlace || nativeMr || translateCity(member.city, 'mr'),
      heightCm: matchedHeight.cm,
      heightLabel: matchedHeight.label,
      city: member.city,
      cityMr: translateCity(member.city, 'mr'),
      district: dist || undefined,
      districtMr: distMr || undefined,
      taluka: tal || undefined,
      talukaMr: talMr || undefined,
      village: vil || undefined,
      villageMr: vilMr || undefined,
      state: 'Maharashtra',
      nativePlace: nativeEn,
      nativePlaceMr: nativeMr,
      religion: member.religion,
      religionMr: translateReligion(member.religion, 'mr'),
      community: member.community,
      communityMr: translateCommunity(member.community, 'mr'),
      motherTongue: member.motherTongue,
      motherTongueMr: translateTongue(member.motherTongue, 'mr'),
      maritalStatus: 'Never Married',
      diet: 'Vegetarian',
      educationCategory: 'Engineering & Tech',
      degree: member.degree || 'Graduate',
      university: 'Pune University',
      occupationCategory: 'Technology & Engineering',
      profession: member.profession || 'Working Professional',
      professionMr: member.profession || 'व्यावसायिक',
      company: 'Private Sector',
      annualIncomeLakh: member.annualIncomeLakh || 18,
      incomeLabel: `₹${member.annualIncomeLakh || 18} LPA`,
      incomeLabelMr: `₹${member.annualIncomeLakh || 18} लाख वार्षिक`,
      verified: true,
      photoUrl: member.photoUrl,
      photoProtected: member.photoUrl ? !member.showPhotoPublicly : true,
      familyType: 'Nuclear',
      fatherOccupation: 'Business / Service',
      fatherOccupationMr: 'व्यवसाय / नोकरी',
      motherOccupation: 'Homemaker',
      motherOccupationMr: 'गृहिणी',
      siblings: '1 Sibling',
      siblingsMr: '१ भावंड',
      horoscope: {
        rashi: 'Vrishabha (Taurus)',
        rashiMr: 'वृषभ',
        nakshatra: 'Rohini',
        nakshatraMr: 'रोहिणी',
        manglik: 'No',
      },
      hobbies: ['Reading', 'Travel', 'Music'],
      hobbiesMr: ['वाचन', 'प्रवास', 'संगीत'],
      bio: cleanBio,
      bioMr: cleanBio,
      partnerExpectation: cleanExp,
      partnerExpectationMr: cleanExp,
      createdDaysAgo: 0,
    };
    localStorage.setItem(
      LOCAL_CUSTOM_PROFILES_KEY,
      JSON.stringify([newProfile, ...filtered])
    );
  } catch {
    // ignore storage errors
  }
}

interface AuthGateProps {
  lang: Language;
  copy: Copy;
  initialMode?: 'user' | 'admin';
  onChangeLang: (lang: Language) => void;
  onBackToHome?: () => void;
  onBrowseAsGuest?: () => void;
  onAuthenticated: (
    token: string,
    user: AuthUser,
    preferences: PartnerPreferences,
    userBundle?: DbUserBundle
  ) => void;
}

export const AuthGate: React.FC<AuthGateProps> = ({
  lang,
  copy,
  initialMode = 'user',
  onChangeLang,
  onBackToHome,
  onBrowseAsGuest,
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<'user' | 'admin'>(initialMode);
  const [userSubTab, setUserSubTab] = useState<'register' | 'login'>('register');

  // Local registration / login state (works offline & on GitHub Pages)
  const localPhotoInputRef = useRef<HTMLInputElement>(null);
  const [localPhotoUrl, setLocalPhotoUrl] = useState('');
  const [localShowPhotoPublicly, setLocalShowPhotoPublicly] = useState(true);
  const [localPhotoUploading, setLocalPhotoUploading] = useState(false);
  const [localName, setLocalName] = useState('');
  const [localEmail, setLocalEmail] = useState('');
  const [localPassword, setLocalPassword] = useState('');
  const [localCity, setLocalCity] = useState('Pune');
  const [localDistrict, setLocalDistrict] = useState('');
  const [localTaluka, setLocalTaluka] = useState('');
  const [localVillage, setLocalVillage] = useState('');
  const [localAge, setLocalAge] = useState(27);
  const [localBirthDate, setLocalBirthDate] = useState('1999-05-15');
  const [localBirthTime, setLocalBirthTime] = useState('08:30');
  const [localBirthPlace, setLocalBirthPlace] = useState('');
  const [localHeightCm, setLocalHeightCm] = useState(175);
  const [localReligion, setLocalReligion] = useState<Religion>('Hindu');
  const [localCommunity, setLocalCommunity] = useState('Maratha');
  const [localCustomCommunity, setLocalCustomCommunity] = useState('');
  const [localMotherTongue, setLocalMotherTongue] = useState('Marathi');
  const [localIncomeLakh, setLocalIncomeLakh] = useState(18);
  const [localDegree, setLocalDegree] = useState('B.E. / MBA');
  const [localProfession, setLocalProfession] = useState('');
  const [localBio, setLocalBio] = useState('');
  const [localPartnerExp, setLocalPartnerExp] = useState('');
  const [localOwnGender, setLocalOwnGender] = useState<Gender>('groom');
  const [localLookingFor, setLocalLookingFor] = useState<'all' | Gender>('bride');

  // User Firebase Auth + Firestore registration state
  const [pendingFirebaseUser, setPendingFirebaseUser] =
    useState<FirebaseUser | null>(null);
  const [pendingToken, setPendingToken] = useState<string>('');
  const [regName, setRegName] = useState('');
  const [regCity, setRegCity] = useState('');
  const [regProfession, setRegProfession] = useState('');
  const [regLookingFor, setRegLookingFor] = useState<'all' | Gender>('all');

  // Admin mode state
  const [adminUsername, setAdminUsername] = useState('Awasthi');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [adminConfigured, setAdminConfigured] = useState<boolean>(true);
  const [adminStatusLoading, setAdminStatusLoading] = useState<boolean>(false);
  const [isStaticHost, setIsStaticHost] = useState<boolean>(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setErrorMsg('');
  }, [initialMode]);

  useEffect(() => {
    if (mode !== 'admin') return;
    let active = true;
    setAdminStatusLoading(true);
    fetch('/api/auth/admin-status')
      .then(async (res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || !ct.includes('application/json')) {
          if (active) {
            setIsStaticHost(true);
            setAdminConfigured(true);
          }
          return;
        }
        const data = (await res.json()) as { configured?: boolean; username?: string };
        if (!active) return;
        setIsStaticHost(false);
        setAdminConfigured(Boolean(data.configured));
        if (data.username) {
          setAdminUsername(data.username);
        }
      })
      .catch(() => {
        if (active) {
          setIsStaticHost(true);
          setAdminConfigured(true);
        }
      })
      .finally(() => {
        if (active) setAdminStatusLoading(false);
      });
    return () => {
      active = false;
    };
  }, [mode]);

  const handleLocalPhotoSelected = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    setLocalPhotoUploading(true);
    try {
      const result = await compressProfilePhoto(file);
      setLocalPhotoUrl(result.dataUrl);
      setLocalShowPhotoPublicly(true);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      if (code === 'FILE_TOO_LARGE') {
        setErrorMsg(copy.photoUploadErrorSize);
      } else {
        setErrorMsg(copy.photoUploadErrorType);
      }
    } finally {
      setLocalPhotoUploading(false);
      if (localPhotoInputRef.current) {
        localPhotoInputRef.current.value = '';
      }
    }
  };

  const handleLocalRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanEmail = localEmail.trim().toLowerCase();
    const cleanName = localName.trim();
    if (cleanName.length < 2) {
      setErrorMsg(
        lang === 'mr' ? 'कृपया पूर्ण नाव नोंदवा.' : 'Please enter your full name.'
      );
      return;
    }
    if (!cleanEmail.includes('@')) {
      setErrorMsg(
        lang === 'mr' ? 'कृपया वैध ईमेल पत्ता नोंदवा.' : 'Please enter a valid email.'
      );
      return;
    }
    if (localPassword.length < 6) {
      setErrorMsg(
        lang === 'mr'
          ? 'पासवर्ड किमान ६ अक्षरांचा असावा.'
          : 'Password must be at least 6 characters.'
      );
      return;
    }

    const existing = readLocalMembers();
    const uid = `local-${cleanEmail.replace(/[^a-z0-9]/g, '_')}`;
    const member: StoredLocalMember = {
      uid,
      name: cleanName,
      email: cleanEmail,
      password: localPassword,
      city: localCity || localDistrict || 'Pune',
      district: localDistrict || undefined,
      taluka: localTaluka || undefined,
      village: localVillage || undefined,
      profession: localProfession.trim() || 'Working Professional',
      age: localAge,
      birthDate: localBirthDate.trim() || undefined,
      birthTime: localBirthTime.trim() || undefined,
      birthPlace: localBirthPlace.trim() || undefined,
      ownGender: localOwnGender,
      lookingFor: localLookingFor,
      degree: localDegree.trim() || 'Graduate',
      heightCm: localHeightCm,
      religion: localReligion,
      community:
        (localCommunity === '__OTHER__'
          ? localCustomCommunity.trim()
          : localCommunity) || 'Other',
      motherTongue: localMotherTongue,
      annualIncomeLakh: localIncomeLakh,
      bio: localBio,
      partnerExpectation: localPartnerExp,
      photoUrl: localPhotoUrl || undefined,
      showPhotoPublicly: localShowPhotoPublicly,
    };

    saveLocalMembers([member, ...existing.filter((m) => m.email !== cleanEmail)]);
    appendCustomProfile(member);

    const prefs: PartnerPreferences = {
      ...DEFAULT_PREFERENCES,
      lookingFor: localLookingFor,
    };

    onAuthenticated(
      `local-${uid}`,
      {
        uid,
        name: cleanName,
        email: cleanEmail,
        lookingFor: localLookingFor,
        role: 'user',
      },
      prefs
    );
  };

  const handleLocalLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const cleanEmail = localEmail.trim().toLowerCase();
    const members = readLocalMembers();
    const found = members.find(
      (m) => m.email === cleanEmail && m.password === localPassword
    );
    if (!found) {
      setErrorMsg(
        lang === 'mr'
          ? 'ईमेल किंवा पासवर्ड चुकीचा आहे. नवीन खाते तयार करा किंवा डेमो लॉगिन वापरा.'
          : 'Invalid email or password. Register a free profile or use Demo Member.'
      );
      return;
    }
    onAuthenticated(
      `local-${found.uid}`,
      {
        uid: found.uid,
        name: found.name,
        email: found.email,
        lookingFor: found.lookingFor,
        role: 'user',
      },
      {
        ...DEFAULT_PREFERENCES,
        lookingFor: found.lookingFor,
      }
    );
  };

  const handleDemoMemberLogin = () => {
    const demoUser: AuthUser = {
      uid: 'local-demo-awasthi',
      name: lang === 'mr' ? 'अवस्थी प्रदिप' : 'Awasthi Pradeep',
      email: 'awasthi.pradeep@saptapadi.in',
      lookingFor: 'all',
      role: 'user',
    };
    onAuthenticated(`local-${demoUser.uid}`, demoUser, DEFAULT_PREFERENCES);
  };

  const handleUserGoogleSignIn = async () => {
    setErrorMsg('');
    setSubmitting(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const fbUser = cred.user;
      const idToken = await fbUser.getIdToken();

      const sessionRes = await fetch('/api/auth/firebase-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          idToken,
          displayName: fbUser.displayName || '',
        }),
      });

      const contentType = sessionRes.headers.get('content-type') || '';
      const staticHost =
        sessionRes.status === 404 ||
        sessionRes.status === 405 ||
        !contentType.includes('application/json');

      let resolvedToken = idToken;
      let resolvedPrefs: PartnerPreferences = DEFAULT_PREFERENCES;

      if (!staticHost) {
        const sessionJson = (await sessionRes.json()) as {
          token?: string;
          user?: AuthUser;
          preferences?: PartnerPreferences;
          error?: string;
        };

        if (!sessionRes.ok || !sessionJson.token || !sessionJson.user) {
          setErrorMsg(
            sessionJson.error || 'Could not verify Google account with server.'
          );
          return;
        }
        resolvedToken = sessionJson.token;
        resolvedPrefs = sessionJson.preferences || DEFAULT_PREFERENCES;
      }

      const existingBundle = await fetchUserBundle(fbUser.uid, resolvedPrefs);

      if (existingBundle) {
        onAuthenticated(
          resolvedToken,
          {
            uid: fbUser.uid,
            name: existingBundle.profile.displayName,
            email: existingBundle.profile.email || fbUser.email || '',
            lookingFor: existingBundle.profile.lookingFor,
            role: 'user',
          },
          existingBundle.workspace.preferences,
          existingBundle
        );
      } else {
        setPendingFirebaseUser(fbUser);
        setPendingToken(resolvedToken);
        setRegName(fbUser.displayName || '');
      }
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : '';
      if (rawMsg.includes('unauthorized-domain')) {
        setErrorMsg(
          lang === 'mr'
            ? 'या GitHub Pages डोमेनवर Google लॉगिन ऐवजी वर दिलेला "मोफत प्रोफाइल नोंदवा" किंवा "डेमो लॉगिन" पर्याय वापरा.'
            : 'Google Sign-In requires adding this domain in Firebase Console. Please use Register Free or One-Click Demo Member above.'
        );
      } else {
        setErrorMsg(rawMsg || 'Google Sign-In failed. Please use Register Free above.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompleteUserRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingFirebaseUser || !pendingToken) return;
    setErrorMsg('');
    setSubmitting(true);
    try {
      const bundle = await createUserBundleInDb({
        uid: pendingFirebaseUser.uid,
        email: pendingFirebaseUser.email || '',
        displayName: regName,
        city: regCity,
        lookingFor: regLookingFor,
        profession: regProfession,
        preferences: {
          ...DEFAULT_PREFERENCES,
          lookingFor: regLookingFor,
        },
      });

      onAuthenticated(
        pendingToken,
        {
          uid: pendingFirebaseUser.uid,
          name: bundle.profile.displayName,
          email: bundle.profile.email,
          lookingFor: bundle.profile.lookingFor,
          role: 'user',
        },
        bundle.workspace.preferences,
        bundle
      );
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not save user profile to database.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      if (isStaticHost) {
        if (adminUsername.trim().toLowerCase() !== 'awasthi' || adminPassword.length < 6) {
          setErrorMsg(
            lang === 'mr'
              ? 'कृपया युजरनेम Awasthi आणि किमान ६ अक्षरांचा पासवर्ड प्रविष्ट करा.'
              : 'Enter username Awasthi and a password (min 6 characters) for local Admin preview.'
          );
          return;
        }
        onAuthenticated(
          'local-admin-session',
          {
            uid: 'admin-awasthi',
            name: 'Awasthi',
            email: 'admin@saptapadi.in',
            lookingFor: 'all',
            role: 'admin',
          },
          DEFAULT_PREFERENCES
        );
        return;
      }

      const endpoint = adminConfigured
        ? '/api/auth/admin-login'
        : '/api/auth/admin-claim';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: adminUsername,
          password: adminPassword,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (res.status === 404 || res.status === 405 || !contentType.includes('application/json')) {
        onAuthenticated(
          'local-admin-session',
          {
            uid: 'admin-awasthi',
            name: 'Awasthi',
            email: 'admin@saptapadi.in',
            lookingFor: 'all',
            role: 'admin',
          },
          DEFAULT_PREFERENCES
        );
        return;
      }
      const data = (await res.json()) as {
        token?: string;
        user?: AuthUser;
        preferences?: PartnerPreferences;
        error?: string;
      };
      if (!res.ok || !data.token || !data.user || !data.preferences) {
        setErrorMsg(data.error || 'Admin authentication failed.');
        return;
      }
      onAuthenticated(data.token, data.user, data.preferences);
    } catch {
      setErrorMsg('Unable to reach authentication server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1B18]">
      {/* Clean Minimal Top Bar */}
      <header className="border-b border-[#E7E2DA] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <span className="font-display text-2xl font-semibold tracking-tight text-[#1E1B18] whitespace-nowrap shrink-0">
            {copy.brand}
          </span>

          <div className="flex items-center gap-3 shrink-0">
            {onBrowseAsGuest && (
              <button
                type="button"
                onClick={onBrowseAsGuest}
                className="px-3 py-1.5 text-xs font-medium text-[#9F1239] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copy.landingNavBrowse}
              </button>
            )}
            {onBackToHome && (
              <button
                type="button"
                onClick={onBackToHome}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#575049] hover:text-[#1E1B18] border border-[#DED7CC] hover:border-[#9F1239] bg-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{copy.backToHome}</span>
              </button>
            )}

            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center p-1 bg-[#F2EDE4] rounded-lg shrink-0"
            >
              <button
                type="button"
                onClick={() => onChangeLang('mr')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
      </header>

      {/* Main Split Content */}
      <main className="flex-1 flex items-center py-10 sm:py-14">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1B18] leading-tight text-balance">
                {copy.heroTitle}
              </h1>
              <p className="text-base text-[#575049] leading-relaxed max-w-xl">
                {copy.heroSubtitle}
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#E7E2DA]">
              <div className="space-y-1">
                <h2 className="font-sans text-sm font-semibold text-[#1E1B18]">
                  {copy.authFeature1Title}
                </h2>
                <p className="text-sm text-[#575049] leading-relaxed">
                  {copy.authFeature1Desc}
                </p>
              </div>
              <div className="space-y-1">
                <h2 className="font-sans text-sm font-semibold text-[#1E1B18]">
                  {copy.authFeature2Title}
                </h2>
                <p className="text-sm text-[#575049] leading-relaxed">
                  {copy.authFeature2Desc}
                </p>
              </div>
              <div className="space-y-1">
                <h2 className="font-sans text-sm font-semibold text-[#1E1B18]">
                  {copy.authFeature3Title}
                </h2>
                <p className="text-sm text-[#575049] leading-relaxed">
                  {copy.authFeature3Desc}
                </p>
              </div>
            </div>
          </div>

          {/* Right Auth Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E7E2DA] rounded-2xl p-6 sm:p-8 max-w-lg mx-auto lg:ml-auto lg:mr-0">
              {/* User Mode vs Admin Mode Switch */}
              <div className="grid grid-cols-2 gap-1 p-1 bg-[#F2EDE4] rounded-lg mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setMode('user');
                    setErrorMsg('');
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                    mode === 'user'
                      ? 'bg-white text-[#1E1B18] shadow-xs'
                      : 'text-[#575049] hover:text-[#1E1B18]'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.authTabUser}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('admin');
                    setErrorMsg('');
                  }}
                  className={`py-2 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                    mode === 'admin'
                      ? 'bg-white text-[#9F1239] shadow-xs'
                      : 'text-[#575049] hover:text-[#1E1B18]'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>{copy.authTabAdmin}</span>
                </button>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-4 px-3.5 py-2.5 text-xs font-medium text-[#9F1239] bg-[#FFF1F2] border border-[#FECDD3] rounded-lg"
                >
                  {errorMsg}
                </div>
              )}

              {mode === 'user' ? (
                !pendingFirebaseUser ? (
                  <div className="space-y-5">
                    {/* Sub-tabs: Register Free vs Member Login */}
                    <div className="flex items-center justify-between gap-4 border-b border-[#E7E2DA] pb-3">
                      <div className="flex items-center gap-5">
                        <button
                          type="button"
                          onClick={() => {
                            setUserSubTab('register');
                            setErrorMsg('');
                          }}
                          className={`text-sm font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                            userSubTab === 'register'
                              ? 'border-[#9F1239] text-[#9F1239]'
                              : 'border-transparent text-[#575049] hover:text-[#1E1B18]'
                          }`}
                        >
                          {copy.localRegTab}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setUserSubTab('login');
                            setErrorMsg('');
                          }}
                          className={`text-sm font-semibold pb-1 border-b-2 transition-colors cursor-pointer ${
                            userSubTab === 'login'
                              ? 'border-[#9F1239] text-[#9F1239]'
                              : 'border-transparent text-[#575049] hover:text-[#1E1B18]'
                          }`}
                        >
                          {copy.localLoginTab}
                        </button>
                      </div>
                    </div>

                    {userSubTab === 'register' ? (
                      <form onSubmit={handleLocalRegister} className="space-y-3.5">
                        {/* Profile Photo Upload Picker */}
                        <div className="flex items-center gap-4 p-3 bg-[#FAF8F5] border border-[#E7E2DA] rounded-xl">
                          <div className="w-16 h-20 rounded-lg overflow-hidden bg-[#EFE9DF] border border-[#DED7CC] shrink-0 flex items-center justify-center">
                            {localPhotoUrl ? (
                              <img
                                src={localPhotoUrl}
                                alt={localName || copy.photoUploadLabel}
                                className="w-full h-full object-cover object-top"
                              />
                            ) : (
                              <Camera className="w-5 h-5 text-[#9F1239]/70" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0 space-y-1.5">
                            <p className="text-xs font-semibold text-[#1E1B18]">
                              {copy.photoUploadLabel}
                            </p>
                            <input
                              ref={localPhotoInputRef}
                              type="file"
                              accept="image/*"
                              onChange={(e) => void handleLocalPhotoSelected(e)}
                              className="hidden"
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                disabled={localPhotoUploading}
                                onClick={() => localPhotoInputRef.current?.click()}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#9F1239] bg-white border border-[#FECDD3] hover:border-[#9F1239] rounded-md cursor-pointer"
                              >
                                <Upload className="w-3.5 h-3.5" />
                                <span>
                                  {localPhotoUploading
                                    ? copy.authSubmitting
                                    : localPhotoUrl
                                      ? copy.photoUploadChangeBtn
                                      : copy.photoUploadSelectBtn}
                                </span>
                              </button>
                              {localPhotoUrl && (
                                <button
                                  type="button"
                                  onClick={() => setLocalPhotoUrl('')}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-[#575049] hover:text-[#9F1239] cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                  <span>{copy.photoUploadRemoveBtn}</span>
                                </button>
                              )}
                            </div>
                            {localPhotoUrl && (
                              <label className="inline-flex items-center gap-1.5 text-[11px] text-[#575049] cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={localShowPhotoPublicly}
                                  onChange={(e) =>
                                    setLocalShowPhotoPublicly(e.target.checked)
                                  }
                                  className="rounded border-[#CFC7BB] text-[#9F1239]"
                                />
                                <span>{copy.photoPublicToggleLabel}</span>
                              </label>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label
                              htmlFor="local-name"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.authNameLabel}
                            </label>
                            <input
                              id="local-name"
                              type="text"
                              required
                              value={localName}
                              onChange={(e) => setLocalName(e.target.value)}
                              placeholder={copy.authNamePlaceholder}
                              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-email"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.authEmailLabel}
                            </label>
                            <input
                              id="local-email"
                              type="email"
                              required
                              value={localEmail}
                              onChange={(e) => setLocalEmail(e.target.value)}
                              placeholder={copy.authEmailPlaceholder}
                              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          <div className="space-y-1">
                            <label
                              htmlFor="local-gender"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.regProfileGenderLabel}
                            </label>
                            <select
                              id="local-gender"
                              value={localOwnGender}
                              onChange={(e) => setLocalOwnGender(e.target.value as Gender)}
                              className="w-full px-2 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            >
                              <option value="groom">{copy.groom}</option>
                              <option value="bride">{copy.bride}</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="local-looking"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.lookingFor}
                            </label>
                            <select
                              id="local-looking"
                              value={localLookingFor}
                              onChange={(e) =>
                                setLocalLookingFor(e.target.value as 'all' | Gender)
                              }
                              className="w-full px-2 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            >
                              <option value="bride">{copy.bride}</option>
                              <option value="groom">{copy.groom}</option>
                              <option value="all">{copy.all}</option>
                            </select>
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="local-age"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.regAgeLabel}
                            </label>
                            <input
                              id="local-age"
                              type="number"
                              min={21}
                              max={55}
                              value={localAge}
                              onChange={(e) => setLocalAge(Number(e.target.value))}
                              className="w-full px-2 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] tabular-nums focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>

                          <div className="space-y-1">
                            <label
                              htmlFor="local-height"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.heightCmLabel}
                            </label>
                            <select
                              id="local-height"
                              value={localHeightCm}
                              onChange={(e) => setLocalHeightCm(Number(e.target.value))}
                              className="w-full px-2 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18]"
                            >
                              {HEIGHT_OPTIONS.map((h) => (
                                <option key={h.cm} value={h.cm}>
                                  {h.label}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          <div className="space-y-1">
                            <label
                              htmlFor="local-religion"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.religionLabel}
                            </label>
                            <select
                              id="local-religion"
                              value={localReligion}
                              onChange={(e) => {
                                const nextRel = e.target.value as Religion;
                                setLocalReligion(nextRel);
                                const nextCastes = getCastesForReligion(nextRel);
                                if (
                                  localCommunity !== '__OTHER__' &&
                                  !nextCastes.includes(localCommunity)
                                ) {
                                  setLocalCommunity(nextCastes[0] ?? '__OTHER__');
                                }
                              }}
                              className="w-full px-2 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                            >
                              {ALL_RELIGIONS.map((r) => (
                                <option key={r} value={r}>
                                  {translateReligion(r, lang)}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-community"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.communityLabel}
                            </label>
                            <select
                              id="local-community"
                              value={localCommunity}
                              onChange={(e) => {
                                const val = e.target.value;
                                setLocalCommunity(val);
                                if (val !== '__OTHER__') {
                                  setLocalCustomCommunity('');
                                }
                              }}
                              className="w-full px-2 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                            >
                              {getCastesForReligion(localReligion).map((c) => (
                                <option key={c} value={c}>
                                  {translateCommunity(c, lang)}
                                </option>
                              ))}
                              <option value="__OTHER__">{copy.otherCasteOption}</option>
                            </select>
                            {localCommunity === '__OTHER__' && (
                              <input
                                id="local-community-custom"
                                type="text"
                                required
                                maxLength={64}
                                value={localCustomCommunity}
                                onChange={(e) => setLocalCustomCommunity(e.target.value)}
                                placeholder={copy.customCastePlaceholder}
                                className="mt-1.5 w-full px-2 py-1.5 text-xs bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                              />
                            )}
                          </div>
                          <div className="space-y-1 col-span-2 sm:col-span-1">
                            <label
                              htmlFor="local-tongue"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.motherTongueLabel}
                            </label>
                            <select
                              id="local-tongue"
                              value={localMotherTongue}
                              onChange={(e) => setLocalMotherTongue(e.target.value)}
                              className="w-full px-2 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18]"
                            >
                              {ALL_TONGUES.map((t) => (
                                <option key={t} value={t}>
                                  {translateTongue(t, lang)}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="p-3 bg-[#FAF8F5] border border-[#E7E2DA] rounded-xl space-y-2">
                          <p className="text-xs font-semibold text-[#9F1239]">
                            {copy.mhLocationSection}
                          </p>
                          <MaharashtraLocationSelector
                            lang={lang}
                            copy={copy}
                            district={localDistrict}
                            taluka={localTaluka}
                            village={localVillage}
                            required
                            idPrefix="reg-mh"
                            onChange={({ district: nextD, taluka: nextT, village: nextV }) => {
                              setLocalDistrict(nextD);
                              setLocalTaluka(nextT);
                              setLocalVillage(nextV);
                              if (nextD && ALL_CITIES.includes(nextD)) {
                                setLocalCity(nextD);
                              }
                            }}
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div className="space-y-1">
                            <label
                              htmlFor="local-city"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.cityLabel}
                            </label>
                            <select
                              id="local-city"
                              value={localCity}
                              onChange={(e) => setLocalCity(e.target.value)}
                              className="w-full px-2.5 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            >
                              {ALL_CITIES.map((c) => (
                                <option key={c} value={c}>
                                  {translateCity(c, lang)}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-prof"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.occupationLabel}
                            </label>
                            <input
                              id="local-prof"
                              type="text"
                              value={localProfession}
                              onChange={(e) => setLocalProfession(e.target.value)}
                              placeholder={copy.authProfessionPlaceholder}
                              className="w-full px-2.5 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-income"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.annualIncomeLakhLabel}
                            </label>
                            <input
                              id="local-income"
                              type="number"
                              min={1}
                              max={250}
                              value={localIncomeLakh}
                              onChange={(e) => setLocalIncomeLakh(Number(e.target.value))}
                              className="w-full px-2.5 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div className="space-y-1">
                            <label
                              htmlFor="local-birth-date"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.birthDateLabel}
                            </label>
                            <input
                              id="local-birth-date"
                              type="date"
                              value={localBirthDate}
                              onChange={(e) => {
                                const val = e.target.value;
                                setLocalBirthDate(val);
                                const y = Number(val.split('-')[0]);
                                if (y > 1950 && y < new Date().getFullYear() - 17) {
                                  const computedAge = new Date().getFullYear() - y;
                                  if (computedAge >= 18 && computedAge <= 65) {
                                    setLocalAge(computedAge);
                                  }
                                }
                              }}
                              className="w-full px-2.5 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-birth-time"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.birthTimeLabel}
                            </label>
                            <input
                              id="local-birth-time"
                              type="time"
                              value={localBirthTime}
                              onChange={(e) => setLocalBirthTime(e.target.value)}
                              className="w-full px-2.5 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg tabular-nums text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-birth-place"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.birthPlaceLabel}
                            </label>
                            <input
                              id="local-birth-place"
                              type="text"
                              maxLength={80}
                              value={localBirthPlace}
                              onChange={(e) => setLocalBirthPlace(e.target.value)}
                              placeholder={copy.birthPlacePlaceholder}
                              className="w-full px-2.5 py-2 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label
                              htmlFor="local-deg"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.regEducationLabel}
                            </label>
                            <input
                              id="local-deg"
                              type="text"
                              value={localDegree}
                              onChange={(e) => setLocalDegree(e.target.value)}
                              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-pass"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.authPasswordLabel}
                            </label>
                            <input
                              id="local-pass"
                              type="password"
                              required
                              minLength={6}
                              value={localPassword}
                              onChange={(e) => setLocalPassword(e.target.value)}
                              placeholder="••••••"
                              className="w-full px-3 py-2 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div className="space-y-1">
                            <label
                              htmlFor="local-bio"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.bioLabel}
                            </label>
                            <textarea
                              id="local-bio"
                              rows={2}
                              value={localBio}
                              onChange={(e) => setLocalBio(e.target.value)}
                              placeholder={copy.bioPlaceholder}
                              className="w-full px-2.5 py-1.5 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                          <div className="space-y-1">
                            <label
                              htmlFor="local-exp"
                              className="block text-xs font-semibold text-[#3D3731]"
                            >
                              {copy.partnerExpectationSection}
                            </label>
                            <textarea
                              id="local-exp"
                              rows={2}
                              value={localPartnerExp}
                              onChange={(e) => setLocalPartnerExp(e.target.value)}
                              placeholder={copy.partnerExpPlaceholder}
                              className="w-full px-2.5 py-1.5 text-xs bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors cursor-pointer"
                        >
                          {copy.authSubmitSignUp}
                        </button>
                        <p className="text-[11px] text-[#7A7168] text-center">
                          {copy.regPhoneOrEmailNote}
                        </p>
                      </form>
                    ) : (
                      <form onSubmit={handleLocalLogin} className="space-y-4">
                        <div className="space-y-1">
                          <label
                            htmlFor="login-email"
                            className="block text-xs font-semibold text-[#3D3731]"
                          >
                            {copy.authEmailLabel}
                          </label>
                          <input
                            id="login-email"
                            type="email"
                            required
                            value={localEmail}
                            onChange={(e) => setLocalEmail(e.target.value)}
                            placeholder={copy.authEmailPlaceholder}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                          />
                        </div>
                        <div className="space-y-1">
                          <label
                            htmlFor="login-pass"
                            className="block text-xs font-semibold text-[#3D3731]"
                          >
                            {copy.authPasswordLabel}
                          </label>
                          <input
                            id="login-pass"
                            type="password"
                            required
                            value={localPassword}
                            onChange={(e) => setLocalPassword(e.target.value)}
                            className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                          />
                        </div>
                        <button
                          type="submit"
                          className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors cursor-pointer"
                        >
                          {copy.authSubmitLogIn}
                        </button>
                      </form>
                    )}

                    {/* Demo Login + Optional Google Sign-In */}
                    <div className="pt-4 border-t border-[#E7E2DA] space-y-2.5">
                      <button
                        type="button"
                        onClick={handleDemoMemberLogin}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold text-[#1E1B18] bg-[#FAF8F5] hover:bg-[#F2EDE4] border border-[#DED7CC] rounded-lg transition-colors cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#9F1239]" />
                        <span>{copy.demoLoginBtn}</span>
                      </button>

                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => void handleUserGoogleSignIn()}
                        className="w-full py-2.5 px-4 text-xs font-medium text-[#575049] hover:text-[#1E1B18] bg-white hover:bg-[#FAF8F5] border border-[#E7E2DA] rounded-lg transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {submitting ? copy.authSubmitting : copy.authUserGoogleBtn}
                      </button>
                      <p className="text-[11px] text-[#7A7168] text-center flex items-center justify-center gap-1">
                        <Lock className="w-3 h-3 text-[#0F766E]" />
                        <span>{copy.localGoogleSectionHint}</span>
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleCompleteUserRegistration} className="space-y-4">
                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl font-semibold text-[#1E1B18]">
                        {copy.authProfileSetupTitle}
                      </h2>
                      <p className="text-xs text-[#575049] leading-relaxed">
                        {copy.authProfileSetupHint}
                      </p>
                    </div>

                    <div className="text-xs px-3 py-2 bg-[#FAF8F5] border border-[#E7E2DA] rounded-lg text-[#575049]">
                      {pendingFirebaseUser.email}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="reg-name"
                        className="block text-xs font-semibold text-[#3D3731]"
                      >
                        {copy.authNameLabel}
                      </label>
                      <input
                        id="reg-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={80}
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder={copy.authNamePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] placeholder:text-[#8E857B] focus:outline-none focus:border-[#9F1239]"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="reg-city"
                          className="block text-xs font-semibold text-[#3D3731]"
                        >
                          {copy.cityLabel}
                        </label>
                        <input
                          id="reg-city"
                          type="text"
                          required
                          minLength={1}
                          maxLength={60}
                          value={regCity}
                          onChange={(e) => setRegCity(e.target.value)}
                          placeholder={copy.authCityPlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] placeholder:text-[#8E857B] focus:outline-none focus:border-[#9F1239]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="reg-prof"
                          className="block text-xs font-semibold text-[#3D3731]"
                        >
                          {copy.occupationLabel}
                        </label>
                        <input
                          id="reg-prof"
                          type="text"
                          maxLength={80}
                          value={regProfession}
                          onChange={(e) => setRegProfession(e.target.value)}
                          placeholder={copy.authProfessionPlaceholder}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] placeholder:text-[#8E857B] focus:outline-none focus:border-[#9F1239]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <span className="block text-xs font-semibold text-[#3D3731]">
                        {copy.authLookingForLabel}
                      </span>
                      <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F2EDE4] rounded-lg">
                        {(['all', 'bride', 'groom'] as Array<'all' | Gender>).map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setRegLookingFor(opt)}
                            className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                              regLookingFor === opt
                                ? 'bg-white text-[#1E1B18] shadow-xs'
                                : 'text-[#575049] hover:text-[#1E1B18]'
                            }`}
                          >
                            {opt === 'all'
                              ? copy.all
                              : opt === 'bride'
                                ? copy.bride
                                : copy.groom}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full mt-2 py-3 px-4 text-sm font-semibold text-white bg-[#9F1239] hover:bg-[#881337] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      {submitting ? copy.authSubmitting : copy.authSaveProfileEnter}
                    </button>
                  </form>
                )
              ) : (
                <>
                  <h2 className="font-display text-2xl font-semibold text-[#1E1B18] mb-3">
                    {adminConfigured
                      ? copy.authAdminLoginTitle
                      : copy.authAdminSetupTitle}
                  </h2>

                  {!adminConfigured && !adminStatusLoading && (
                    <p className="mb-4 px-3.5 py-2.5 text-xs text-[#3D3731] bg-[#FAF8F5] border border-[#E7E2DA] rounded-lg leading-relaxed">
                      {copy.authAdminSetupHint}
                    </p>
                  )}

                  <form onSubmit={handleAdminSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="auth-admin-username"
                        className="block text-xs font-semibold text-[#3D3731]"
                      >
                        {copy.authUsernameLabel}
                      </label>
                      <input
                        id="auth-admin-username"
                        type="text"
                        required
                        autoComplete="username"
                        value={adminUsername}
                        onChange={(e) => setAdminUsername(e.target.value)}
                        placeholder={copy.authUsernamePlaceholder}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] placeholder:text-[#8E857B] focus:outline-none focus:border-[#9F1239]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="auth-admin-password"
                          className="block text-xs font-semibold text-[#3D3731]"
                        >
                          {copy.authPasswordLabel}
                        </label>
                        {!adminConfigured && (
                          <span className="text-[11px] text-[#7A7168]">
                            {copy.authAdminPasswordHint}
                          </span>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          id="auth-admin-password"
                          type={showPassword ? 'text' : 'password'}
                          required
                          minLength={6}
                          maxLength={128}
                          autoComplete="current-password"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          className="w-full pl-3.5 pr-10 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239]"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A7168] hover:text-[#1E1B18] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting || adminStatusLoading}
                      className="w-full mt-2 py-3 px-4 text-sm font-semibold text-white bg-[#9F1239] hover:bg-[#881337] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                    >
                      {submitting
                        ? copy.authSubmitting
                        : adminConfigured
                          ? copy.authSubmitAdminLogin
                          : copy.authSubmitAdminClaim}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E7E2DA] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7A7168]">
          <p>
            <span className="font-display text-sm font-semibold text-[#1E1B18] mr-2">
              {copy.brand}
            </span>
            © 2026
          </p>
          <p>Developed by Awasthi Pradeep</p>
        </div>
      </footer>
    </div>
  );
};

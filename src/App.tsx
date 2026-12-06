import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { signOut } from 'firebase/auth';
import {
  ArrowLeft,
  Bookmark,
  Database,
  FileDown,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  UserPlus,
  X,
} from 'lucide-react';
import { PROFILE_PHOTOS } from './data/profilePhotos';
import { AdminPanel } from './components/AdminPanel';
import { AuthGate, type AuthUser } from './components/AuthGate';
import { CompareModal } from './components/CompareModal';
import { CreateProfileModal } from './components/CreateProfileModal';
import { FilterSidebar } from './components/FilterSidebar';
import { InterestsView } from './components/InterestsView';
import { LandingPage } from './components/LandingPage';
import { PreferencesModal } from './components/PreferencesModal';
import { ProfileCard } from './components/ProfileCard';
import { ProfileDetailModal } from './components/ProfileDetailModal';
import { ToastNotification } from './components/ToastNotification';
import { TopBar } from './components/TopBar';
import { TopMatchesDashboard } from './components/TopMatchesDashboard';
import { UserDatabaseModal } from './components/UserDatabaseModal';
import { PROFILES } from './data/profiles';
import { auth } from './firebase';
import {
  DbUserBundle,
  DbUserProfile,
  fetchProfileVerificationsInDb,
  saveUserWorkspaceInDb,
  updateOwnUserProfileInDb,
} from './services/firestoreService';
import {
  COPY,
  translateCity,
  translateCommunity,
  translateDiet,
  translateEducation,
  translateMaritalStatus,
  translateOccupation,
  translateReligion,
  translateTongue,
} from './i18n/translations';
import {
  ActiveTab,
  FilterState,
  Gender,
  Language,
  PartnerPreferences,
  Profile,
  ProfileActivity,
  RankedMatchResult,
  SearchFacets,
  SentInterest,
  SortOption,
  ToastMessage,
} from './types/matrimony';
import {
  calculateCompatibility,
  DEFAULT_FILTERS,
  DEFAULT_PREFERENCES,
  filterAndSortProfiles,
  getTopMatches,
} from './utils/matchmaking';
import { downloadProfileBiodataPdf } from './utils/biodataPdf';
import {
  translateDistrict,
  translateTaluka,
  translateVillage,
} from './data/maharashtraLocations';

const STORAGE_KEYS = {
  lang: 'saptapadi_lang_v1',
  guestWorkspace: 'saptapadi_guest_workspace_v1',
  customProfiles: 'saptapadi_custom_profiles_v1',
  ownProfileId: 'saptapadi_own_profile_id_v1',
};

interface GuestWorkspaceStorage {
  preferences?: PartnerPreferences;
  shortlistedIds?: string[];
  sentInterests?: SentInterest[];
  acceptedIncomingIds?: string[];
  photoRequestedIds?: string[];
}

const INITIAL_ACTIVITIES: ProfileActivity[] = [
  {
    id: 'act-1',
    profileId: 'sp-101',
    type: 'profile_view',
    timeEn: '12 mins ago',
    timeMr: '१२ मिनिटांपूर्वी',
    read: false,
  },
  {
    id: 'act-2',
    profileId: 'sp-104',
    type: 'photo_request',
    timeEn: '1 hr ago',
    timeMr: '१ तासापूर्वी',
    read: false,
    photoApproved: false,
  },
];

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(() =>
    readJsonStorage<Language>(STORAGE_KEYS.lang, 'mr')
  );
  // Session token held strictly in React memory (never persisted to localStorage)
  const [authSession, setAuthSession] = useState<{
    token: string;
    user: AuthUser;
  } | null>(null);
  const [inWorkspace, setInWorkspace] = useState(false);
  const [showAuthScreen, setShowAuthScreen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState<'user' | 'admin'>('user');
  const [dbUserProfile, setDbUserProfile] = useState<DbUserProfile | null>(null);
  const [verificationOverrides, setVerificationOverrides] = useState<
    Record<string, boolean>
  >({});
  const workspaceHydratedRef = useRef(false);

  const [customProfiles, setCustomProfiles] = useState<Profile[]>(() =>
    readJsonStorage<Profile[]>(STORAGE_KEYS.customProfiles, [])
  );

  const baseProfilesWithPhotos = useMemo<Profile[]>(() => {
    const merged = [...customProfiles, ...PROFILES];
    return merged.map((p) => ({
      ...p,
      photoUrl: p.photoUrl ?? PROFILE_PHOTOS[p.id],
      photoProtected: PROFILE_PHOTOS[p.id] ? false : p.photoProtected,
    }));
  }, [customProfiles]);

  const initialGuestWs = useMemo(
    () => readJsonStorage<GuestWorkspaceStorage>(STORAGE_KEYS.guestWorkspace, {}),
    []
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [preferences, setPreferences] = useState<PartnerPreferences>(
    () => initialGuestWs.preferences ?? DEFAULT_PREFERENCES
  );

  // Search + top-5 dashboard state
  const [searchResults, setSearchResults] = useState<RankedMatchResult[]>(
    () =>
      filterAndSortProfiles(
        PROFILES.map((p) => ({
          ...p,
          photoUrl: p.photoUrl ?? PROFILE_PHOTOS[p.id],
          photoProtected: PROFILE_PHOTOS[p.id] ? false : p.photoProtected,
        })),
        DEFAULT_FILTERS,
        DEFAULT_PREFERENCES
      ).results
  );
  const [searchFacets, setSearchFacets] = useState<SearchFacets | null>(
    () => filterAndSortProfiles(PROFILES, DEFAULT_FILTERS, DEFAULT_PREFERENCES).facets
  );
  const [topFiveMatches, setTopFiveMatches] = useState<RankedMatchResult[]>(() =>
    getTopMatches(
      PROFILES.map((p) => ({
        ...p,
        photoUrl: p.photoUrl ?? PROFILE_PHOTOS[p.id],
        photoProtected: PROFILE_PHOTOS[p.id] ? false : p.photoProtected,
      })),
      DEFAULT_PREFERENCES,
      5
    )
  );
  const [searchLoading, setSearchLoading] = useState(false);
  const [topLoading, setTopLoading] = useState(false);
  const [searchError, setSearchError] = useState(false);

  const [shortlistedIds, setShortlistedIds] = useState<string[]>(
    () => initialGuestWs.shortlistedIds ?? []
  );
  const [sentInterests, setSentInterests] = useState<SentInterest[]>(
    () => initialGuestWs.sentInterests ?? []
  );
  const [acceptedIncomingIds, setAcceptedIncomingIds] = useState<string[]>(
    () => initialGuestWs.acceptedIncomingIds ?? []
  );
  const [photoRequestedIds, setPhotoRequestedIds] = useState<string[]>(
    () => initialGuestWs.photoRequestedIds ?? []
  );
  const [activities, setActivities] = useState<ProfileActivity[]>(INITIAL_ACTIVITIES);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [adminViewOpen, setAdminViewOpen] = useState(false);
  const [userDbModalOpen, setUserDbModalOpen] = useState(false);
  const [createProfileOpen, setCreateProfileOpen] = useState(false);
  const [ownProfileId, setOwnProfileId] = useState<string | null>(() =>
    readJsonStorage<string | null>(STORAGE_KEYS.ownProfileId, null)
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Sync admin-managed verification flags from Cloud Firestore when verified Firebase user is present
  useEffect(() => {
    if (!authSession) return;
    if (!auth.currentUser || !auth.currentUser.emailVerified) return;
    let active = true;
    fetchProfileVerificationsInDb()
      .then((overrides) => {
        if (active) setVerificationOverrides(overrides);
      })
      .catch(() => {
        // fallback gracefully to base profile verification flags
      });
    return () => {
      active = false;
    };
  }, [authSession]);

  // Persist workspace state to localStorage when browsing as guest or local member
  useEffect(() => {
    if (dbUserProfile) return;
    try {
      const payload: GuestWorkspaceStorage = {
        preferences,
        shortlistedIds,
        acceptedIncomingIds,
        photoRequestedIds,
        sentInterests,
      };
      localStorage.setItem(STORAGE_KEYS.guestWorkspace, JSON.stringify(payload));
    } catch {
      // ignore storage errors
    }
  }, [
    dbUserProfile,
    preferences,
    shortlistedIds,
    acceptedIncomingIds,
    photoRequestedIds,
    sentInterests,
  ]);

  // Persist user's own workspace state to Cloud Firestore (debounced 1200ms)
  useEffect(() => {
    if (!authSession || authSession.user.role !== 'user' || !dbUserProfile) return;
    if (!workspaceHydratedRef.current) {
      workspaceHydratedRef.current = true;
      return;
    }
    const uid = authSession.user.uid;
    const timer = window.setTimeout(() => {
      void saveUserWorkspaceInDb(uid, {
        preferences,
        shortlistedIds,
        acceptedIncomingIds,
        photoRequestedIds,
        sentInterests,
      }).catch(() => {
        // ignore transient errors; handleFirestoreError logs details
      });
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [
    authSession,
    dbUserProfile,
    preferences,
    shortlistedIds,
    acceptedIncomingIds,
    photoRequestedIds,
    sentInterests,
  ]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, 'id'>) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 6500);
    },
    []
  );

  // Trigger a live profile-view alert only after >= 10s dwell + user interaction while signed in
  useEffect(() => {
    if (!authSession) return;
    if (activities.some((a) => a.id === 'act-3')) return;

    let interacted = false;
    let dwelled = false;
    let triggered = false;

    const maybeTrigger = () => {
      if (triggered || !interacted || !dwelled) return;
      triggered = true;
      const viewer = PROFILES.find((p) => p.id === 'sp-103');
      if (!viewer) return;

      setActivities((prev) => {
        if (prev.some((a) => a.id === 'act-3')) return prev;
        return [
          {
            id: 'act-3',
            profileId: 'sp-103',
            type: 'profile_view',
            timeEn: 'Just now',
            timeMr: 'आत्ताच',
            read: false,
          },
          ...prev,
        ];
      });

      const currentCopy = COPY[lang];
      const viewerName = lang === 'mr' ? viewer.nameMr : viewer.name;
      pushToast({
        kind: 'profile_view',
        title: `${viewerName} ${currentCopy.viewedYourProfile}`,
        subtitle: `${viewer.age} ${currentCopy.yearsShort} · ${translateCity(
          viewer.city,
          lang
        )}`,
        actionLabel: currentCopy.viewInInterests,
        onAction: () => setActiveTab('interests'),
      });
    };

    const onInteract = () => {
      interacted = true;
      maybeTrigger();
    };

    const dwellTimer = window.setTimeout(() => {
      dwelled = true;
      maybeTrigger();
    }, 10500);

    window.addEventListener('pointerdown', onInteract, { once: true });
    window.addEventListener('keydown', onInteract, { once: true });

    return () => {
      window.clearTimeout(dwellTimer);
      window.removeEventListener('pointerdown', onInteract);
      window.removeEventListener('keydown', onInteract);
    };
  }, [authSession, activities, lang, pushToast]);

  const effectiveFilters: FilterState = useMemo(() => {
    if (activeTab === 'matches') {
      return {
        ...filters,
        sortBy: 'best_match',
      };
    }
    return filters;
  }, [activeTab, filters]);

  const fetchSearchFromBackend = useCallback(
    async (
      nextFilters: FilterState,
      nextPrefs: PartnerPreferences,
      token: string | null,
      signal?: AbortSignal
    ) => {
      if (!token || token.startsWith('local-')) {
        const local = filterAndSortProfiles(
          baseProfilesWithPhotos,
          nextFilters,
          nextPrefs
        );
        setSearchResults(local.results);
        setSearchFacets(local.facets);
        setSearchError(false);
        setSearchLoading(false);
        return;
      }

      setSearchLoading(true);
      setSearchError(false);
      try {
        const res = await fetch('/api/profiles/search', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ filters: nextFilters, preferences: nextPrefs }),
          signal,
        });
        if (res.status === 401) {
          setAuthSession(null);
          return;
        }
        const contentType = res.headers.get('content-type') || '';
        if (
          res.status === 404 ||
          res.status === 405 ||
          !contentType.includes('application/json')
        ) {
          const local = filterAndSortProfiles(
            baseProfilesWithPhotos,
            nextFilters,
            nextPrefs
          );
          setSearchResults(local.results);
          setSearchFacets(local.facets);
          return;
        }
        if (!res.ok) throw new Error('Search failed');
        const data = (await res.json()) as {
          results: RankedMatchResult[];
          facets: SearchFacets;
        };
        setSearchResults(
          data.results.map((item) => ({
            ...item,
            profile: {
              ...item.profile,
              photoUrl: item.profile.photoUrl ?? PROFILE_PHOTOS[item.profile.id],
              photoProtected: PROFILE_PHOTOS[item.profile.id]
                ? false
                : item.profile.photoProtected,
            },
          }))
        );
        setSearchFacets(data.facets);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setSearchError(true);
        }
      } finally {
        setSearchLoading(false);
      }
    },
    [baseProfilesWithPhotos]
  );

  const fetchTopFiveFromBackend = useCallback(
    async (
      nextPrefs: PartnerPreferences,
      token: string | null,
      signal?: AbortSignal
    ) => {
      if (!token || token.startsWith('local-')) {
        setTopFiveMatches(getTopMatches(baseProfilesWithPhotos, nextPrefs, 5));
        setTopLoading(false);
        return;
      }

      setTopLoading(true);
      try {
        const res = await fetch('/api/matches/top', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ preferences: nextPrefs, limit: 5 }),
          signal,
        });
        if (res.status === 401) {
          setAuthSession(null);
          return;
        }
        const contentType = res.headers.get('content-type') || '';
        if (
          res.status === 404 ||
          res.status === 405 ||
          !contentType.includes('application/json')
        ) {
          setTopFiveMatches(getTopMatches(baseProfilesWithPhotos, nextPrefs, 5));
          return;
        }
        if (!res.ok) throw new Error('Top matches failed');
        const data = (await res.json()) as {
          topMatches: RankedMatchResult[];
        };
        setTopFiveMatches(
          data.topMatches.map((item) => ({
            ...item,
            profile: {
              ...item.profile,
              photoUrl: item.profile.photoUrl ?? PROFILE_PHOTOS[item.profile.id],
              photoProtected: PROFILE_PHOTOS[item.profile.id]
                ? false
                : item.profile.photoProtected,
            },
          }))
        );
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setTopFiveMatches(getTopMatches(baseProfilesWithPhotos, nextPrefs, 5));
        }
      } finally {
        setTopLoading(false);
      }
    },
    [baseProfilesWithPhotos]
  );

  useEffect(() => {
    if (!inWorkspace) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void fetchSearchFromBackend(
        effectiveFilters,
        preferences,
        authSession?.token ?? null,
        controller.signal
      );
    }, 60);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [inWorkspace, authSession, effectiveFilters, preferences, fetchSearchFromBackend]);

  useEffect(() => {
    if (!inWorkspace) return;
    const controller = new AbortController();
    void fetchTopFiveFromBackend(
      preferences,
      authSession?.token ?? null,
      controller.signal
    );
    return () => controller.abort();
  }, [inWorkspace, authSession, preferences, fetchTopFiveFromBackend]);

  const copy = COPY[lang];

  const shortlistSet = useMemo(() => new Set(shortlistedIds), [shortlistedIds]);
  const sentSet = useMemo(
    () => new Set(sentInterests.map((s) => s.profileId)),
    [sentInterests]
  );
  const acceptedSet = useMemo(
    () => new Set(acceptedIncomingIds),
    [acceptedIncomingIds]
  );
  const photoReqSet = useMemo(
    () => new Set(photoRequestedIds),
    [photoRequestedIds]
  );
  const compareSet = useMemo(() => new Set(compareIds), [compareIds]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.lookingFor !== 'all') count++;
    if (filters.searchQuery.trim()) count++;
    if (
      filters.ageMin !== DEFAULT_FILTERS.ageMin ||
      filters.ageMax !== DEFAULT_FILTERS.ageMax
    )
      count++;
    if (
      filters.heightMinCm !== DEFAULT_FILTERS.heightMinCm ||
      filters.heightMaxCm !== DEFAULT_FILTERS.heightMaxCm
    )
      count++;
    if (filters.minIncomeLakh > 0) count++;
    if (filters.verifiedOnly) count++;
    if (filters.withPhotoOnly) count++;
    if (filters.district) count++;
    if (filters.taluka) count++;
    if (filters.village) count++;
    count +=
      filters.cities.length +
      filters.religions.length +
      filters.communities.length +
      filters.motherTongues.length +
      filters.educationCategories.length +
      filters.occupationCategories.length +
      filters.maritalStatuses.length +
      filters.diets.length;
    return count;
  }, [filters]);

  const profilesWithOverrides = useMemo(() => {
    return baseProfilesWithPhotos.map((p) =>
      typeof verificationOverrides[p.id] === 'boolean'
        ? { ...p, verified: verificationOverrides[p.id] }
        : p
    );
  }, [baseProfilesWithPhotos, verificationOverrides]);

  const displayedMatches = useMemo(() => {
    const merged = searchResults.map((item) =>
      typeof verificationOverrides[item.profile.id] === 'boolean'
        ? {
            ...item,
            profile: {
              ...item.profile,
              verified: verificationOverrides[item.profile.id],
            },
          }
        : item
    );
    if (activeTab === 'matches') {
      return merged.filter((item) => item.match.score >= 60);
    }
    return merged;
  }, [searchResults, verificationOverrides, activeTab]);

  const topFiveMatchesWithOverrides = useMemo(() => {
    return topFiveMatches.map((item) =>
      typeof verificationOverrides[item.profile.id] === 'boolean'
        ? {
            ...item,
            profile: {
              ...item.profile,
              verified: verificationOverrides[item.profile.id],
            },
          }
        : item
    );
  }, [topFiveMatches, verificationOverrides]);

  const shortlistedItems = useMemo(() => {
    return profilesWithOverrides
      .filter((p) => shortlistSet.has(p.id))
      .map((profile) => ({
        profile,
        match: calculateCompatibility(profile, preferences),
      }));
  }, [profilesWithOverrides, shortlistSet, preferences]);

  const incomingItems = useMemo(() => {
    return profilesWithOverrides
      .filter((p) => p.incomingProposal)
      .map((profile) => ({
        profile,
        match: calculateCompatibility(profile, preferences),
      }));
  }, [profilesWithOverrides, preferences]);

  const sentItems = useMemo(() => {
    return sentInterests
      .map((record) => {
        const profile = profilesWithOverrides.find((p) => p.id === record.profileId);
        if (!profile) return null;
        return {
          record,
          profile,
          match: calculateCompatibility(profile, preferences),
        };
      })
      .filter(
        (
          item
        ): item is {
          record: SentInterest;
          profile: Profile;
          match: ReturnType<typeof calculateCompatibility>;
        } => item !== null
      );
  }, [profilesWithOverrides, sentInterests, preferences]);

  const activityItems = useMemo(() => {
    return activities
      .map((activity) => {
        const profile = profilesWithOverrides.find((p) => p.id === activity.profileId);
        if (!profile) return null;
        return {
          activity,
          profile,
          match: calculateCompatibility(profile, preferences),
        };
      })
      .filter(
        (
          item
        ): item is {
          activity: ProfileActivity;
          profile: Profile;
          match: ReturnType<typeof calculateCompatibility>;
        } => item !== null
      );
  }, [profilesWithOverrides, activities, preferences]);

  const compareItems = useMemo(() => {
    return compareIds
      .map((id) => profilesWithOverrides.find((p) => p.id === id))
      .filter((p): p is Profile => Boolean(p))
      .map((profile) => ({
        profile,
        match: calculateCompatibility(profile, preferences),
      }));
  }, [profilesWithOverrides, compareIds, preferences]);

  const handleToggleShortlist = (profileId: string) => {
    setShortlistedIds((prev) =>
      prev.includes(profileId)
        ? prev.filter((id) => id !== profileId)
        : [...prev, profileId]
    );
  };

  const handleSendInterest = (profile: Profile, note = '') => {
    if (sentSet.has(profile.id)) return;
    const now = new Date();
    const sentAt = now.toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    setSentInterests((prev) => [
      { profileId: profile.id, note, sentAt, status: 'pending' },
      ...prev,
    ]);
    pushToast({
      kind: 'action_info',
      title: copy.toastInterestSentTitle,
      subtitle: lang === 'mr' ? profile.nameMr : profile.name,
      actionLabel: copy.viewInInterests,
      onAction: () => setActiveTab('interests'),
    });
  };

  const handleAcceptIncoming = (profileId: string) => {
    setAcceptedIncomingIds((prev) =>
      prev.includes(profileId) ? prev : [...prev, profileId]
    );
  };

  const handleRequestPhoto = (profileId: string) => {
    if (photoReqSet.has(profileId)) return;
    setPhotoRequestedIds((prev) => [...prev, profileId]);
    const target = PROFILES.find((p) => p.id === profileId);
    if (target) {
      pushToast({
        kind: 'photo_request',
        title: copy.toastPhotoRequestedTitle,
        subtitle: lang === 'mr' ? target.nameMr : target.name,
      });
    }
  };

  const handleApprovePhotoRequest = (activityId: string) => {
    setActivities((prev) =>
      prev.map((a) =>
        a.id === activityId ? { ...a, photoApproved: true, read: true } : a
      )
    );
  };

  const handleMarkAllActivitiesRead = () => {
    setActivities((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  const handleToggleCompare = (profileId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(profileId)) {
        return prev.filter((id) => id !== profileId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), profileId];
      }
      return [...prev, profileId];
    });
  };

  const handleSavePreferences = async (nextPrefs: PartnerPreferences) => {
    setPreferences(nextPrefs);
    if (nextPrefs.lookingFor !== 'all') {
      setFilters((prev) => ({ ...prev, lookingFor: nextPrefs.lookingFor }));
    }
    if (!authSession || authSession.token.startsWith('local-')) return;
    try {
      const res = await fetch('/api/preferences', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authSession.token}`,
        },
        body: JSON.stringify({ preferences: nextPrefs }),
      });
      if (res.status === 401) {
        setAuthSession(null);
      }
    } catch {
      // handled gracefully; local state + /api/matches/top still updates
    }
  };

  const handleAuthenticated = (
    token: string,
    user: AuthUser,
    serverPreferences: PartnerPreferences,
    userBundle?: DbUserBundle
  ) => {
    workspaceHydratedRef.current = false;
    const loadedCustom = readJsonStorage<Profile[]>(STORAGE_KEYS.customProfiles, []);
    setCustomProfiles(loadedCustom);
    if (loadedCustom.some((p) => p.id === user.uid)) {
      setOwnProfileId(user.uid);
      try {
        localStorage.setItem(STORAGE_KEYS.ownProfileId, JSON.stringify(user.uid));
      } catch {
        // ignore storage errors
      }
    }
    setAuthSession({ token, user });
    setShowAuthScreen(false);
    setInWorkspace(true);
    if (userBundle) {
      setDbUserProfile(userBundle.profile);
      setPreferences(userBundle.workspace.preferences);
      setShortlistedIds(userBundle.workspace.shortlistedIds);
      setAcceptedIncomingIds(userBundle.workspace.acceptedIncomingIds);
      setPhotoRequestedIds(userBundle.workspace.photoRequestedIds);
      setSentInterests(userBundle.workspace.sentInterests);
    } else {
      setDbUserProfile(null);
      setPreferences(serverPreferences);
    }
    setActivities(INITIAL_ACTIVITIES);
    setCompareIds([]);
    setAdminViewOpen(user.role === 'admin');
    if (user.lookingFor !== 'all') {
      setFilters((prev) => ({ ...prev, lookingFor: user.lookingFor }));
    } else {
      setFilters(DEFAULT_FILTERS);
    }
  };

  const ownProfile = useMemo(() => {
    if (ownProfileId) {
      const found = customProfiles.find((p) => p.id === ownProfileId);
      if (found) return found;
    }
    if (authSession) {
      const byUid = customProfiles.find((p) => p.id === authSession.user.uid);
      if (byUid) return byUid;
    }
    return customProfiles[0] ?? null;
  }, [customProfiles, ownProfileId, authSession]);

  const handleSaveCustomProfile = (profile: Profile) => {
    const isEditing = customProfiles.some((p) => p.id === profile.id);
    const nextProfiles = [profile, ...customProfiles.filter((p) => p.id !== profile.id)];
    setCustomProfiles(nextProfiles);
    setOwnProfileId(profile.id);
    try {
      localStorage.setItem(STORAGE_KEYS.customProfiles, JSON.stringify(nextProfiles));
      localStorage.setItem(STORAGE_KEYS.ownProfileId, JSON.stringify(profile.id));
    } catch {
      // ignore storage errors
    }
    if (filters.lookingFor !== 'all' && filters.lookingFor !== profile.gender) {
      setFilters((prev) => ({ ...prev, lookingFor: 'all' }));
    }
    setCreateProfileOpen(false);
    setAdminViewOpen(false);
    setInWorkspace(true);
    setActiveTab('discover');
    pushToast({
      kind: 'action_info',
      title: isEditing ? copy.myProfileUpdatedToast : copy.myProfileSavedToast,
      subtitle: lang === 'mr' ? profile.nameMr : profile.name,
      actionLabel: copy.viewBiodata,
      onAction: () => setSelectedProfile(profile),
    });
  };

  const handleBiodataDownloadedToast = useCallback(
    (profileName?: string) => {
      pushToast({
        kind: 'action_info',
        title: copy.biodataPdfSavedToast,
        subtitle: profileName ?? copy.brand,
      });
    },
    [copy.biodataPdfSavedToast, copy.brand, pushToast]
  );

  const handleLogOut = () => {
    workspaceHydratedRef.current = false;
    void signOut(auth).catch(() => {
      // ignore signOut errors
    });
    setAuthSession(null);
    setShowAuthScreen(false);
    setInWorkspace(false);
    setDbUserProfile(null);
    setAdminViewOpen(false);
    setUserDbModalOpen(false);
    setSelectedProfile(null);
    setPreferencesOpen(false);
    setCompareOpen(false);
    setCompareIds([]);
    setFilters(DEFAULT_FILTERS);
  };

  const handleUpdateOwnDbProfile = async (updates: {
    displayName: string;
    city: string;
    lookingFor: 'all' | Gender;
    profession: string;
  }) => {
    if (!authSession || !dbUserProfile) return;
    await updateOwnUserProfileInDb(authSession.user.uid, updates);
    setDbUserProfile({
      ...dbUserProfile,
      ...updates,
      updatedAtIso: new Date().toISOString(),
    });
    setAuthSession({
      ...authSession,
      user: {
        ...authSession.user,
        name: updates.displayName.trim(),
        lookingFor: updates.lookingFor,
      },
    });
  };

  const effectiveSelectedProfile = useMemo(() => {
    if (!selectedProfile) return null;
    return typeof verificationOverrides[selectedProfile.id] === 'boolean'
      ? { ...selectedProfile, verified: verificationOverrides[selectedProfile.id] }
      : selectedProfile;
  }, [selectedProfile, verificationOverrides]);

  const selectedMatch = useMemo(() => {
    if (!effectiveSelectedProfile) return null;
    return calculateCompatibility(effectiveSelectedProfile, preferences);
  }, [effectiveSelectedProfile, preferences]);

  const activeFilterChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; onClear: () => void }> = [];
    if (filters.lookingFor !== 'all') {
      chips.push({
        key: 'lookingFor',
        label: filters.lookingFor === 'bride' ? copy.bride : copy.groom,
        onClear: () => setFilters((f) => ({ ...f, lookingFor: 'all' })),
      });
    }
    if (
      filters.ageMin !== DEFAULT_FILTERS.ageMin ||
      filters.ageMax !== DEFAULT_FILTERS.ageMax
    ) {
      chips.push({
        key: 'ageRange',
        label: `${filters.ageMin}–${filters.ageMax} ${copy.yearsShort}`,
        onClear: () =>
          setFilters((f) => ({
            ...f,
            ageMin: DEFAULT_FILTERS.ageMin,
            ageMax: DEFAULT_FILTERS.ageMax,
          })),
      });
    }
    if (filters.district) {
      chips.push({
        key: 'mh-district',
        label: translateDistrict(filters.district, lang),
        onClear: () =>
          setFilters((f) => ({ ...f, district: '', taluka: '', village: '' })),
      });
    }
    if (filters.taluka && filters.district) {
      chips.push({
        key: 'mh-taluka',
        label: translateTaluka(filters.district, filters.taluka, lang),
        onClear: () => setFilters((f) => ({ ...f, taluka: '', village: '' })),
      });
    }
    if (filters.village && filters.district && filters.taluka) {
      chips.push({
        key: 'mh-village',
        label: translateVillage(
          filters.district,
          filters.taluka,
          filters.village,
          lang
        ),
        onClear: () => setFilters((f) => ({ ...f, village: '' })),
      });
    }
    filters.cities.forEach((city) =>
      chips.push({
        key: `city-${city}`,
        label: translateCity(city, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            cities: f.cities.filter((c) => c !== city),
          })),
      })
    );
    filters.religions.forEach((r) =>
      chips.push({
        key: `religion-${r}`,
        label: translateReligion(r, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            religions: f.religions.filter((x) => x !== r),
          })),
      })
    );
    filters.communities.forEach((c) =>
      chips.push({
        key: `comm-${c}`,
        label: translateCommunity(c, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            communities: f.communities.filter((x) => x !== c),
          })),
      })
    );
    filters.educationCategories.forEach((edu) =>
      chips.push({
        key: `edu-${edu}`,
        label: translateEducation(edu, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            educationCategories: f.educationCategories.filter((x) => x !== edu),
          })),
      })
    );
    filters.occupationCategories.forEach((occ) =>
      chips.push({
        key: `occ-${occ}`,
        label: translateOccupation(occ, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            occupationCategories: f.occupationCategories.filter((x) => x !== occ),
          })),
      })
    );
    filters.motherTongues.forEach((t) =>
      chips.push({
        key: `tongue-${t}`,
        label: translateTongue(t, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            motherTongues: f.motherTongues.filter((x) => x !== t),
          })),
      })
    );
    filters.maritalStatuses.forEach((m) =>
      chips.push({
        key: `marital-${m}`,
        label: translateMaritalStatus(m, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            maritalStatuses: f.maritalStatuses.filter((x) => x !== m),
          })),
      })
    );
    filters.diets.forEach((d) =>
      chips.push({
        key: `diet-${d}`,
        label: translateDiet(d, lang),
        onClear: () =>
          setFilters((f) => ({
            ...f,
            diets: f.diets.filter((x) => x !== d),
          })),
      })
    );
    if (filters.minIncomeLakh > 0) {
      chips.push({
        key: 'income',
        label: `₹${filters.minIncomeLakh}L+`,
        onClear: () => setFilters((f) => ({ ...f, minIncomeLakh: 0 })),
      });
    }
    if (filters.withPhotoOnly) {
      chips.push({
        key: 'photo',
        label: copy.withPhotoOnly,
        onClear: () => setFilters((f) => ({ ...f, withPhotoOnly: false })),
      });
    }
    return chips;
  }, [filters, lang, copy]);

  const unreadInterestsBadge =
    activities.filter((a) => !a.read).length +
    incomingItems.filter((i) => !acceptedSet.has(i.profile.id)).length;

  if (showAuthScreen && !authSession) {
    return (
      <AuthGate
        lang={lang}
        copy={copy}
        initialMode={authInitialMode}
        onChangeLang={setLang}
        onBackToHome={() => {
          setShowAuthScreen(false);
          setInWorkspace(false);
        }}
        onBrowseAsGuest={() => {
          setShowAuthScreen(false);
          setInWorkspace(true);
        }}
        onAuthenticated={handleAuthenticated}
      />
    );
  }

  if (!inWorkspace && !authSession) {
    return (
      <>
        <LandingPage
          lang={lang}
          copy={copy}
          customProfiles={customProfiles}
          hasOwnProfile={Boolean(ownProfile)}
          onChangeLang={setLang}
          onOpenAuth={(mode) => {
            setAuthInitialMode(mode);
            setShowAuthScreen(true);
          }}
          onOpenCreateProfile={() => setCreateProfileOpen(true)}
          onExploreProfiles={(initialFilters, openProfile) => {
            if (initialFilters) {
              setFilters({ ...DEFAULT_FILTERS, ...initialFilters });
            }
            if (openProfile) {
              setSelectedProfile(openProfile);
            }
            setActiveTab('discover');
            setShowAuthScreen(false);
            setInWorkspace(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
        {createProfileOpen && (
          <CreateProfileModal
            lang={lang}
            copy={copy}
            existingProfile={ownProfile}
            defaultName=""
            onSaveProfile={handleSaveCustomProfile}
            onBiodataDownloaded={() =>
              handleBiodataDownloadedToast(
                ownProfile ? (lang === 'mr' ? ownProfile.nameMr : ownProfile.name) : undefined
              )
            }
            onClose={() => setCreateProfileOpen(false)}
          />
        )}
      </>
    );
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1B18]">
      <TopBar
        copy={copy}
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setAdminViewOpen(false);
          setActiveTab(tab);
        }}
        shortlistCount={shortlistedIds.length}
        unreadInterestsBadge={unreadInterestsBadge}
        onOpenPreferences={() => setPreferencesOpen(true)}
      />

      {/* Editorial Discovery Header + Workspace Toolbar */}
      <section className="border-b border-[#E7E2DA] bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E1B18] leading-tight text-balance">
                {copy.heroTitle}
              </h1>
              <p className="text-sm sm:text-base text-[#575049] leading-relaxed">
                {copy.heroSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 self-start md:self-auto shrink-0">
              <div className="text-xs text-[#575049] flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setInWorkspace(false);
                    setAdminViewOpen(false);
                  }}
                  className="inline-flex items-center gap-1 font-medium text-[#575049] hover:text-[#1E1B18] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{copy.backToHome}</span>
                </button>
                <span aria-hidden="true">·</span>

                {authSession ? (
                  <>
                    {authSession.user.role === 'admin' && (
                      <>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#9F1239]">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{copy.adminRoleBadge}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <button
                          type="button"
                          onClick={() => setAdminViewOpen((prev) => !prev)}
                          className="font-semibold text-[#1E1B18] hover:text-[#9F1239] underline-offset-2 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {adminViewOpen
                            ? copy.adminBackToMatchmaking
                            : copy.adminPanelButton}
                        </button>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    {authSession.user.role === 'user' && dbUserProfile && (
                      <>
                        <button
                          type="button"
                          onClick={() => setUserDbModalOpen(true)}
                          className="inline-flex items-center gap-1 font-semibold text-[#1E1B18] hover:text-[#9F1239] underline-offset-2 hover:underline cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <Database className="w-3.5 h-3.5 text-[#9F1239]" />
                          <span>{copy.userDbButton}</span>
                        </button>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span>
                      {copy.signedInAs}{' '}
                      <strong className="font-semibold text-[#1E1B18]">
                        {authSession.user.name}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={handleLogOut}
                      className="font-medium text-[#9F1239] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copy.logOut}
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-[#575049]">{copy.guestBrowseBadge}</span>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthInitialMode('user');
                        setShowAuthScreen(true);
                      }}
                      className="font-semibold text-[#9F1239] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copy.registerFreeCta}
                    </button>
                  </>
                )}

                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setCreateProfileOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#9F1239] hover:bg-[#881337] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>{ownProfile ? copy.editMyProfileBtn : copy.createProfileBtn}</span>
                </button>
                {ownProfile && (
                  <button
                    type="button"
                    onClick={() => {
                      void downloadProfileBiodataPdf(ownProfile, lang, {
                        includeProtectedPhoto: true,
                      }).then(() =>
                        handleBiodataDownloadedToast(
                          lang === 'mr' ? ownProfile.nameMr : ownProfile.name
                        )
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#9F1239] bg-white border border-[#FECDD3] hover:border-[#9F1239] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>{copy.downloadBiodataPdfBtn}</span>
                  </button>
                )}
              </div>

              {/* Language Switch cleanly placed in workspace header */}
              <div
                role="group"
                aria-label="Language"
                className="inline-flex items-center p-1 bg-[#F2EDE4] rounded-lg shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setLang('mr')}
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
                  onClick={() => setLang('en')}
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

          {/* Quick Workspace Search & Filter Bar */}
          {!adminViewOpen && (activeTab === 'discover' || activeTab === 'matches') && (
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#7A7168] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={filters.searchQuery}
                  onChange={(e) =>
                    setFilters({ ...filters, searchQuery: e.target.value })
                  }
                  placeholder={copy.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] placeholder:text-[#8E857B] focus:outline-none focus:border-[#9F1239]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center p-1 bg-[#F2EDE4] rounded-lg shrink-0">
                  {(['all', 'bride', 'groom'] as Array<'all' | Gender>).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFilters({ ...filters, lookingFor: opt })}
                      className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        filters.lookingFor === opt
                          ? 'bg-white text-[#1E1B18] shadow-xs'
                          : 'text-[#575049] hover:text-[#1E1B18]'
                      }`}
                    >
                      {opt === 'all' ? copy.all : opt === 'bride' ? copy.bride : copy.groom}
                    </button>
                  ))}
                </div>

                <select
                  aria-label={copy.sortBy}
                  value={effectiveFilters.sortBy}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      sortBy: e.target.value as SortOption,
                    })
                  }
                  className="px-3 py-2.5 text-xs font-medium bg-[#FAF8F5] border border-[#DED7CC] rounded-lg text-[#1E1B18] focus:outline-none focus:border-[#9F1239] cursor-pointer"
                >
                  <option value="best_match">{copy.sortBestMatch}</option>
                  <option value="newest">{copy.sortNewest}</option>
                  <option value="age_asc">{copy.sortAgeAsc}</option>
                  <option value="income_desc">{copy.sortIncomeDesc}</option>
                </select>

                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-medium bg-white border border-[#DED7CC] rounded-lg text-[#1E1B18] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>{copy.mobileFilters}</span>
                  {activeFilterCount > 0 && (
                    <span className="text-[#9F1239] tabular-nums">
                      ({activeFilterCount})
                    </span>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Content Area */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {adminViewOpen && authSession?.user.role === 'admin' ? (
          <AdminPanel
            token={authSession.token}
            lang={lang}
            copy={copy}
            verificationOverrides={verificationOverrides}
            onUnauthorized={handleLogOut}
            onProfileVerificationChanged={(nextOverrides) => {
              if (nextOverrides) {
                setVerificationOverrides(nextOverrides);
              }
              void fetchSearchFromBackend(
                effectiveFilters,
                preferences,
                authSession.token
              );
              void fetchTopFiveFromBackend(preferences, authSession.token);
            }}
            onBack={() => setAdminViewOpen(false)}
          />
        ) : (
          <>
            {/* Top 5 Compatible Profiles Dashboard */}
            {(activeTab === 'discover' || activeTab === 'matches') && (
              <TopMatchesDashboard
                topMatches={topFiveMatchesWithOverrides}
                loading={topLoading}
                lang={lang}
                copy={copy}
                onOpenProfile={setSelectedProfile}
                onOpenPreferences={() => setPreferencesOpen(true)}
              />
            )}

        {(activeTab === 'discover' || activeTab === 'matches') && (
          <div className="flex items-start gap-8">
            <FilterSidebar
              copy={copy}
              lang={lang}
              filters={filters}
              facets={searchFacets}
              onChange={setFilters}
              onReset={() => setFilters(DEFAULT_FILTERS)}
              activeFilterCount={activeFilterCount}
              mobileOpen={mobileFiltersOpen}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />

            <div className="flex-1 min-w-0 space-y-5">
              {/* Result Count & Removable Active Filter Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#575049]">
                  <span className="font-semibold text-[#1E1B18] tabular-nums">
                    {displayedMatches.length}
                  </span>{' '}
                  {copy.profilesFound}
                  {searchLoading && (
                    <span className="ml-2 text-xs text-[#7A7168]">
                      · {copy.loadingResults}
                    </span>
                  )}
                </p>

                {activeFilterChips.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2">
                    {activeFilterChips.map((chip) => (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={chip.onClear}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-white border border-[#DED7CC] rounded-md text-[#3D3731] hover:border-[#9F1239] hover:text-[#9F1239] cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>{chip.label}</span>
                        <X className="w-3 h-3" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setFilters(DEFAULT_FILTERS)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#9F1239] hover:underline cursor-pointer px-1"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>{copy.resetFilters}</span>
                    </button>
                  </div>
                )}
              </div>

              {searchError ? (
                <div className="bg-white border border-[#E7E2DA] rounded-xl p-10 text-center space-y-3">
                  <p className="text-sm text-[#575049]">{copy.errorResults}</p>
                  <button
                    type="button"
                    onClick={() =>
                      void fetchSearchFromBackend(
                        effectiveFilters,
                        preferences,
                        authSession?.token ?? null
                      )
                    }
                    className="px-4 py-2 text-xs font-medium bg-[#9F1239] text-white rounded-lg hover:bg-[#881337] cursor-pointer"
                  >
                    {copy.retry}
                  </button>
                </div>
              ) : displayedMatches.length === 0 ? (
                <div className="bg-white border border-[#E7E2DA] rounded-xl p-12 text-center space-y-3">
                  <h3 className="font-display text-xl font-semibold text-[#1E1B18]">
                    {copy.noResultsTitle}
                  </h3>
                  <p className="text-sm text-[#575049] max-w-md mx-auto">
                    {copy.noResultsDesc}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilters(DEFAULT_FILTERS)}
                    className="mt-2 inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#9F1239] text-white rounded-lg hover:bg-[#881337] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{copy.resetFilters}</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {displayedMatches.map(({ profile, match }) => (
                    <ProfileCard
                      key={profile.id}
                      profile={profile}
                      match={match}
                      lang={lang}
                      copy={copy}
                      isShortlisted={shortlistSet.has(profile.id)}
                      isInterestSent={sentSet.has(profile.id)}
                      isPhotoRequested={photoReqSet.has(profile.id)}
                      isCompared={compareSet.has(profile.id)}
                      onOpenProfile={setSelectedProfile}
                      onToggleShortlist={handleToggleShortlist}
                      onSendInterest={(p) => handleSendInterest(p)}
                      onRequestPhoto={handleRequestPhoto}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'shortlisted' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#1E1B18]">
                {copy.navShortlisted} ({shortlistedItems.length})
              </h2>
            </div>

            {shortlistedItems.length === 0 ? (
              <div className="bg-white border border-[#E7E2DA] rounded-xl p-12 text-center space-y-3">
                <Bookmark className="w-8 h-8 text-[#9E958B] mx-auto" />
                <h3 className="font-display text-xl font-semibold text-[#1E1B18]">
                  {copy.emptyShortlistTitle}
                </h3>
                <p className="text-sm text-[#575049] max-w-md mx-auto">
                  {copy.emptyShortlistDesc}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('discover')}
                  className="mt-2 px-4 py-2 text-xs font-medium bg-[#9F1239] text-white rounded-lg hover:bg-[#881337] cursor-pointer"
                >
                  {copy.navDiscover}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {shortlistedItems.map(({ profile, match }) => (
                  <ProfileCard
                    key={profile.id}
                    profile={profile}
                    match={match}
                    lang={lang}
                    copy={copy}
                    isShortlisted={true}
                    isInterestSent={sentSet.has(profile.id)}
                    isPhotoRequested={photoReqSet.has(profile.id)}
                    isCompared={compareSet.has(profile.id)}
                    onOpenProfile={setSelectedProfile}
                    onToggleShortlist={handleToggleShortlist}
                    onSendInterest={(p) => handleSendInterest(p)}
                    onRequestPhoto={handleRequestPhoto}
                    onToggleCompare={handleToggleCompare}
                  />
                ))}
              </div>
            )}
          </div>
        )}

            {activeTab === 'interests' && (
              <InterestsView
                lang={lang}
                copy={copy}
                activities={activityItems}
                incoming={incomingItems}
                sent={sentItems}
                acceptedIncomingIds={acceptedSet}
                onAcceptIncoming={handleAcceptIncoming}
                onApprovePhotoRequest={handleApprovePhotoRequest}
                onMarkAllActivitiesRead={handleMarkAllActivitiesRead}
                onOpenProfile={setSelectedProfile}
              />
            )}
          </>
        )}
      </main>

      {/* Compare Floating Bar */}
      {compareItems.length > 0 && (
        <div className="sticky bottom-4 z-30 px-4 pointer-events-none">
          <div className="max-w-2xl mx-auto bg-[#1E1B18] text-white rounded-xl px-4 py-3 shadow-xl flex items-center justify-between gap-4 pointer-events-auto">
            <div className="flex items-center gap-3 min-w-0">
              <Scale className="w-4 h-4 text-[#FDA4AF] shrink-0" />
              <div className="text-xs truncate">
                <span className="font-semibold tabular-nums">
                  {compareItems.length}/3
                </span>{' '}
                ·{' '}
                {compareItems
                  .map(({ profile }) =>
                    lang === 'mr' ? profile.nameMr : profile.name
                  )
                  .join(', ')}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCompareIds([])}
                className="px-2.5 py-1.5 text-xs text-[#D6CFC7] hover:text-white cursor-pointer"
              >
                {copy.clearCompare}
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="px-3.5 py-1.5 text-xs font-medium bg-[#9F1239] hover:bg-[#881337] text-white rounded-lg cursor-pointer whitespace-nowrap"
              >
                {copy.openCompare}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E7E2DA] bg-white mt-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7A7168]">
          <p>
            <span className="font-display text-sm font-semibold text-[#1E1B18] mr-2">
              {copy.brand}
            </span>
            © 2026 · Developed by Awasthi Pradeep
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveTab('discover')}
              className="hover:text-[#1E1B18] cursor-pointer"
            >
              {copy.navDiscover}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('matches')}
              className="hover:text-[#1E1B18] cursor-pointer"
            >
              {copy.navMatches}
            </button>
            <button
              type="button"
              onClick={() => setPreferencesOpen(true)}
              className="hover:text-[#1E1B18] cursor-pointer"
            >
              {copy.ctaPreferences}
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {effectiveSelectedProfile && selectedMatch && (
        <ProfileDetailModal
          profile={effectiveSelectedProfile}
          match={selectedMatch}
          lang={lang}
          copy={copy}
          isShortlisted={shortlistSet.has(effectiveSelectedProfile.id)}
          isInterestSent={sentSet.has(effectiveSelectedProfile.id)}
          isPhotoRequested={photoReqSet.has(effectiveSelectedProfile.id)}
          isCompared={compareSet.has(effectiveSelectedProfile.id)}
          isOwnProfile={effectiveSelectedProfile.id === ownProfile?.id}
          onBiodataDownloaded={() =>
            handleBiodataDownloadedToast(
              lang === 'mr'
                ? effectiveSelectedProfile.nameMr
                : effectiveSelectedProfile.name
            )
          }
          onClose={() => setSelectedProfile(null)}
          onToggleShortlist={handleToggleShortlist}
          onSendInterest={handleSendInterest}
          onRequestPhoto={handleRequestPhoto}
          onToggleCompare={handleToggleCompare}
        />
      )}

      {userDbModalOpen && dbUserProfile && (
        <UserDatabaseModal
          profile={dbUserProfile}
          shortlistCount={shortlistedIds.length}
          sentCount={sentInterests.length}
          copy={copy}
          onSaveOwnProfile={handleUpdateOwnDbProfile}
          onClose={() => setUserDbModalOpen(false)}
        />
      )}

      {preferencesOpen && (
        <PreferencesModal
          preferences={preferences}
          lang={lang}
          copy={copy}
          onSave={handleSavePreferences}
          onClose={() => setPreferencesOpen(false)}
        />
      )}

      {compareOpen && compareItems.length > 0 && (
        <CompareModal
          items={compareItems}
          lang={lang}
          copy={copy}
          sentIds={sentSet}
          onRemove={(id) =>
            setCompareIds((prev) => {
              const next = prev.filter((x) => x !== id);
              if (next.length === 0) setCompareOpen(false);
              return next;
            })
          }
          onSendInterest={(p) => handleSendInterest(p)}
          onOpenProfile={setSelectedProfile}
          onClose={() => setCompareOpen(false)}
        />
      )}

      {createProfileOpen && (
        <CreateProfileModal
          lang={lang}
          copy={copy}
          existingProfile={ownProfile}
          defaultName={authSession?.user.name ?? ''}
          onSaveProfile={handleSaveCustomProfile}
          onBiodataDownloaded={() =>
            handleBiodataDownloadedToast(
              ownProfile ? (lang === 'mr' ? ownProfile.nameMr : ownProfile.name) : undefined
            )
          }
          onClose={() => setCreateProfileOpen(false)}
        />
      )}

      <ToastNotification
        toasts={toasts}
        onDismiss={dismissToast}
        closeLabel={copy.close}
      />
    </div>
  );
}

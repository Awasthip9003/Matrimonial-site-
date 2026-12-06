import {
  translateCasteOption,
  translateReligionOption,
} from '../data/religionsAndCastes';
import { Language } from '../types/matrimony';

export interface Copy {
  brand: string;
  navDiscover: string;
  navMatches: string;
  navShortlisted: string;
  navInterests: string;
  ctaPreferences: string;
  heroTitle: string;
  heroSubtitle: string;
  searchPlaceholder: string;
  all: string;
  bride: string;
  groom: string;
  filtersTitle: string;
  resetFilters: string;
  lookingFor: string;
  ageRange: string;
  heightRange: string;
  cityLabel: string;
  religionLabel: string;
  communityLabel: string;
  motherTongueLabel: string;
  educationLabel: string;
  occupationLabel: string;
  maritalStatusLabel: string;
  dietLabel: string;
  minIncomeLabel: string;
  verifiedOnly: string;
  withPhotoOnly: string;
  sortBy: string;
  sortBestMatch: string;
  sortNewest: string;
  sortAgeAsc: string;
  sortIncomeDesc: string;
  profilesFound: string;
  matchLabel: string;
  verifiedText: string;
  photoProtectedTitle: string;
  photoProtectedHint: string;
  requestPhoto: string;
  photoRequested: string;
  sendInterest: string;
  interestSent: string;
  shortlist: string;
  shortlisted: string;
  compare: string;
  comparing: string;
  viewBiodata: string;
  yearsShort: string;
  compatibilityTitle: string;
  criteriaMatched: string;
  aboutSection: string;
  careerSection: string;
  familySection: string;
  horoscopeSection: string;
  partnerExpectationSection: string;
  hobbiesLabel: string;
  fatherLabel: string;
  motherLabel: string;
  siblingsLabel: string;
  familyTypeLabel: string;
  nativePlaceLabel: string;
  rashiLabel: string;
  nakshatraLabel: string;
  manglikLabel: string;
  anyOption: string;
  nonManglik: string;
  manglikOnly: string;
  prefModalTitle: string;
  prefModalSubtitle: string;
  savePreferences: string;
  applyFilters: string;
  noResultsTitle: string;
  noResultsDesc: string;
  compareDrawerTitle: string;
  clearCompare: string;
  openCompare: string;
  sentInterestsTitle: string;
  receivedInterestsTitle: string;
  acceptProposal: string;
  acceptedStatus: string;
  pendingStatus: string;
  emptyShortlistTitle: string;
  emptyShortlistDesc: string;
  emptyInterestsTitle: string;
  emptyInterestsDesc: string;
  sendWithNote: string;
  notePlaceholder: string;
  close: string;
  mobileFilters: string;
  topFiveTitle: string;
  topFiveSubtitle: string;
  adjustPreferences: string;
  loadingResults: string;
  errorResults: string;
  retry: string;
  rankPrefix: string;
  verifiedTooltipTitle: string;
  verifiedTooltipDesc: string;
  activitySectionTitle: string;
  viewedYourProfile: string;
  sentPhotoRequest: string;
  approvePhoto: string;
  photoApprovedLabel: string;
  markAllRead: string;
  viewInInterests: string;
  toastInterestSentTitle: string;
  toastPhotoRequestedTitle: string;
  authTabSignUp: string;
  authTabLogIn: string;
  authSignUpTitle: string;
  authLogInTitle: string;
  authNameLabel: string;
  authNamePlaceholder: string;
  authEmailLabel: string;
  authEmailPlaceholder: string;
  authPasswordLabel: string;
  authPasswordHint: string;
  authLookingForLabel: string;
  authSubmitSignUp: string;
  authSubmitLogIn: string;
  authSubmitting: string;
  authFeature1Title: string;
  authFeature1Desc: string;
  authFeature2Title: string;
  authFeature2Desc: string;
  authFeature3Title: string;
  authFeature3Desc: string;
  signedInAs: string;
  logOut: string;
  authTabAdmin: string;
  authAdminLoginTitle: string;
  authAdminSetupTitle: string;
  authAdminSetupHint: string;
  authUsernameLabel: string;
  authUsernamePlaceholder: string;
  authAdminPasswordHint: string;
  authSubmitAdminClaim: string;
  authSubmitAdminLogin: string;
  adminRoleBadge: string;
  adminPanelButton: string;
  adminBackToMatchmaking: string;
  adminPanelTitle: string;
  adminPanelSubtitle: string;
  adminStatTotalProfiles: string;
  adminStatVerified: string;
  adminStatPending: string;
  adminStatRegisteredUsers: string;
  adminProfilesListTitle: string;
  adminMembersListTitle: string;
  adminVerifyAction: string;
  adminRevokeVerifyAction: string;
  adminNoMembersYet: string;
  authTabUser: string;
  authUserTitle: string;
  authUserSubtitle: string;
  authUserGoogleBtn: string;
  authProfileSetupTitle: string;
  authProfileSetupHint: string;
  authCityPlaceholder: string;
  authProfessionPlaceholder: string;
  authSaveProfileEnter: string;
  authAdminConnectGoogle: string;
  authAdminConnectGoogleHint: string;
  userDbButton: string;
  userDbTitle: string;
  userDbIsolationNote: string;
  userDbEmailLabel: string;
  userDbActivityLabel: string;
  userDbSaveBtn: string;
  userDbSavedNotice: string;
  adminDbRefresh: string;
  backToHome: string;
  landingNavFeatures: string;
  landingNavHowItWorks: string;
  landingNavStories: string;
  landingNavTrust: string;
  landingNavLogin: string;
  landingHeroTitle: string;
  landingHeroSubtitle: string;
  landingHeroPrimaryCta: string;
  landingHeroAdminLink: string;
  landingHeroCaption: string;
  landingStat1Value: string;
  landingStat1Label: string;
  landingStat2Value: string;
  landingStat2Label: string;
  landingStat3Value: string;
  landingStat3Label: string;
  landingStat4Value: string;
  landingStat4Label: string;
  landingFeaturesTitle: string;
  landingFeaturesSubtitle: string;
  landingCap1Title: string;
  landingCap1Desc: string;
  landingCap2Title: string;
  landingCap2Desc: string;
  landingCap3Title: string;
  landingCap3Desc: string;
  landingCap4Title: string;
  landingCap4Desc: string;
  landingHowTitle: string;
  landingStep1Title: string;
  landingStep1Desc: string;
  landingStep2Title: string;
  landingStep2Desc: string;
  landingStep3Title: string;
  landingStep3Desc: string;
  landingStoriesTitle: string;
  landingStoriesSubtitle: string;
  landingStory1Names: string;
  landingStory1Meta: string;
  landingStory1Quote: string;
  landingStory2Names: string;
  landingStory2Meta: string;
  landingStory2Quote: string;
  landingCtaTitle: string;
  landingCtaDesc: string;
  landingCtaButton: string;
  landingNavBrowse: string;
  landingNavRegisterFree: string;
  quickSearchTitle: string;
  quickSearchLookingFor: string;
  quickSearchAgeFrom: string;
  quickSearchAgeTo: string;
  quickSearchCta: string;
  featuredTitle: string;
  featuredSubtitle: string;
  exploreAllProfiles: string;
  directoryTitle: string;
  directorySubtitle: string;
  directoryByCity: string;
  directoryByCommunity: string;
  directoryByTongue: string;
  guestBrowseBadge: string;
  registerFreeCta: string;
  memberLoginCta: string;
  demoLoginBtn: string;
  localRegTab: string;
  localLoginTab: string;
  localGoogleSectionHint: string;
  regProfileGenderLabel: string;
  regAgeLabel: string;
  regEducationLabel: string;
  regPhoneOrEmailNote: string;
  createProfileBtn: string;
  editMyProfileBtn: string;
  createProfileTitle: string;
  editProfileTitle: string;
  createProfileSubtitle: string;
  photoUploadLabel: string;
  photoUploadSelectBtn: string;
  photoUploadChangeBtn: string;
  photoUploadRemoveBtn: string;
  photoUploadHint: string;
  photoPublicToggleLabel: string;
  photoUploadErrorType: string;
  photoUploadErrorSize: string;
  companyLabel: string;
  annualIncomeLakhLabel: string;
  heightCmLabel: string;
  bioLabel: string;
  bioPlaceholder: string;
  partnerExpPlaceholder: string;
  saveMyProfileBtn: string;
  myProfileSavedToast: string;
  myProfileUpdatedToast: string;
  downloadBiodataPdfBtn: string;
  downloadingPdfBtn: string;
  biodataPdfTitle: string;
  biodataPdfSavedToast: string;
  mhLocationSection: string;
  districtLabel: string;
  talukaLabel: string;
  villageLabel: string;
  selectDistrictPlaceholder: string;
  selectTalukaPlaceholder: string;
  selectTalukaDisabledPlaceholder: string;
  selectVillagePlaceholder: string;
  selectVillageDisabledPlaceholder: string;
  otherVillageOption: string;
  customVillagePlaceholder: string;
  otherCasteOption: string;
  customCastePlaceholder: string;
  genderLabel: string;
  birthDetailsSection: string;
  birthDateLabel: string;
  birthTimeLabel: string;
  birthPlaceLabel: string;
  birthPlacePlaceholder: string;
}

export const COPY: Record<Language, Copy> = {
  mr: {
    brand: 'सप्तपदी',
    navDiscover: 'प्रोफाइल्स',
    navMatches: 'योग्य जुळण्या',
    navShortlisted: 'निवडलेले',
    navInterests: 'प्रस्ताव',
    ctaPreferences: 'माझ्या अपेक्षा',
    heroTitle: 'विश्वासार्ह व सुयोग्य जोडीदार शोध',
    heroSubtitle:
      'वय, ठिकाण, शिक्षण, व्यवसाय आणि धर्मानुसार अचूक प्रोफाइल्स फिल्टर करा व पारदर्शक जुळणी गुणांसह सर्वोत्तम जोडीदार निवडा.',
    searchPlaceholder: 'नाव, शहर, व्यवसाय, धर्म, शिक्षण किंवा कोड शोधा...',
    all: 'सर्व',
    bride: 'वधू',
    groom: 'वर',
    filtersTitle: 'प्रगत फिल्टर्स',
    resetFilters: 'रीसेट करा',
    lookingFor: 'कोणासाठी शोधत आहात',
    ageRange: 'वय मर्यादा (वर्षे)',
    heightRange: 'उंची',
    cityLabel: 'ठिकाण / शहर',
    religionLabel: 'धर्म',
    communityLabel: 'जात / समाज',
    motherTongueLabel: 'मातृभाषा',
    educationLabel: 'शिक्षण',
    occupationLabel: 'व्यवसाय / कार्यक्षेत्र',
    maritalStatusLabel: 'वैवाहिक स्थिती',
    dietLabel: 'आहार पद्धती',
    minIncomeLabel: 'किमान वार्षिक उत्पन्न',
    verifiedOnly: 'केवळ ओळखपत्र प्रमाणित (Verified)',
    withPhotoOnly: 'केवळ फोटो असलेले प्रोफाइल्स',
    sortBy: 'क्रमवारी',
    sortBestMatch: 'सर्वोत्तम जुळणी',
    sortNewest: 'नवीन प्रोफाइल्स',
    sortAgeAsc: 'वय (कमी ते जास्त)',
    sortIncomeDesc: 'उत्पन्न (जास्त ते कमी)',
    profilesFound: 'प्रोफाइल्स सापडले',
    matchLabel: 'जुळणी',
    verifiedText: 'प्रमाणित',
    photoProtectedTitle: 'फोटो सुरक्षित',
    photoProtectedHint: 'खाजगीपणासाठी फोटो मर्यादित आहे',
    requestPhoto: 'फोटो विनंती पाठवा',
    photoRequested: 'फोटो विनंती पाठवली',
    sendInterest: 'पसंती पाठवा',
    interestSent: 'पसंती पाठवली',
    shortlist: 'जतन करा',
    shortlisted: 'जतन केले',
    compare: 'तुलना करा',
    comparing: 'तुलनेत जोडले',
    viewBiodata: 'संपूर्ण बायोडाटा पहा',
    yearsShort: 'वर्षे',
    compatibilityTitle: 'तुमच्या अपेक्षांशी सुसंगतता',
    criteriaMatched: 'निकष जुळले',
    aboutSection: 'वैयक्तिक माहिती',
    careerSection: 'शिक्षण व व्यवसाय',
    familySection: 'कौटुंबिक पार्श्वभूमी',
    horoscopeSection: 'पत्रिका व जीवनशैली',
    partnerExpectationSection: 'जोडीदाराबाबत अपेक्षा',
    hobbiesLabel: 'छंद व आवडी',
    fatherLabel: 'वडील',
    motherLabel: 'आई',
    siblingsLabel: 'भावंडे',
    familyTypeLabel: 'कुटुंब पद्धती',
    nativePlaceLabel: 'मूळ गाव',
    rashiLabel: 'राशी',
    nakshatraLabel: 'नक्षत्र',
    manglikLabel: 'मंगळ स्थिती',
    anyOption: 'कोणतेही चालेल',
    nonManglik: 'फक्त मंगळ नसलेले',
    manglikOnly: 'मंगळ असलेले',
    prefModalTitle: 'माझ्या जोडीदाराबाबतच्या अपेक्षा',
    prefModalSubtitle:
      'तुमच्या अपेक्षा येथे नोंदवा — डॅशबोर्डवरील सर्वोत्तम ५ जुळण्या तात्काळ अद्ययावत होतील.',
    savePreferences: 'अपेक्षा जतन करा',
    applyFilters: 'फिल्टर्स लागू करा',
    noResultsTitle: 'निवडलेल्या फिल्टर्सनुसार प्रोफाइल्स सापडले नाहीत',
    noResultsDesc: 'कृपया काही फिल्टर्स सैल करा किंवा रीसेट बटणावर क्लिक करून सर्व प्रोफाइल्स पहा.',
    compareDrawerTitle: 'प्रोफाइल तुलना',
    clearCompare: 'साफ करा',
    openCompare: 'तुलना पहा',
    sentInterestsTitle: 'तुम्ही पाठवलेले प्रस्ताव',
    receivedInterestsTitle: 'तुम्हाला आलेले प्रस्ताव',
    acceptProposal: 'प्रस्ताव स्वीकारा',
    acceptedStatus: 'स्वीकारले',
    pendingStatus: 'प्रतीक्षेत',
    emptyShortlistTitle: 'अद्याप कोणतेही प्रोफाइल जतन केलेले नाही',
    emptyShortlistDesc: 'तुम्हाला आवडलेल्या प्रोफाइल्सवर "जतन करा" बटण दाबून यादी तयार करा.',
    emptyInterestsTitle: 'अद्याप कोणतेही प्रस्ताव पाठवलेले नाहीत',
    emptyInterestsDesc: 'योग्य प्रोफाइल्सना "पसंती पाठवा" निवडून संवादाची सुरुवात करा.',
    sendWithNote: 'संदेशासह पसंती पाठवा',
    notePlaceholder: 'उदा. तुमचा बायोडाटा आम्हाला आवडला, कुटुंबाशी संवाद साधायला आवडेल...',
    close: 'बंद करा',
    mobileFilters: 'फिल्टर्स',
    topFiveTitle: 'तुमच्यासाठी सर्वोत्तम ५ जुळण्या',
    topFiveSubtitle:
      'तुमच्या वय, ठिकाण, धर्म, शिक्षण आणि व्यवसायाच्या अपेक्षांशी सर्वाधिक सुसंगत प्रोफाइल्स',
    adjustPreferences: 'अपेक्षा बदला',
    loadingResults: 'प्रोफाइल्स शोधत आहोत...',
    errorResults: 'प्रोफाइल्स लोड करताना अडचण आली. कृपया पुन्हा प्रयत्न करा.',
    retry: 'पुन्हा प्रयत्न करा',
    rankPrefix: '#',
    verifiedTooltipTitle: 'ओळखपत्र प्रमाणित प्रोफाइल',
    verifiedTooltipDesc:
      'सरकारी ओळखपत्र (आधार / पासपोर्ट) आणि लाइव्ह सेल्फी पडताळणीद्वारे या युजरची ओळख निश्चित करण्यात आली आहे.',
    activitySectionTitle: 'अलीकडील घडामोडी (प्रोफाइल भेटी व फोटो विनंत्या)',
    viewedYourProfile: 'यांनी तुमचे प्रोफाइल पाहिले',
    sentPhotoRequest: 'यांनी तुमच्या फोटोची विनंती पाठवली आहे',
    approvePhoto: 'फोटो मंजूर करा',
    photoApprovedLabel: 'फोटो मंजूर केला',
    markAllRead: 'सर्व वाचलेले करा',
    viewInInterests: 'प्रस्ताव पहा',
    toastInterestSentTitle: 'पसंतीचा प्रस्ताव पाठवला',
    toastPhotoRequestedTitle: 'फोटो विनंती पाठवली',
    authTabSignUp: 'नवीन खाते (Sign Up)',
    authTabLogIn: 'लॉगिन (Log In)',
    authSignUpTitle: 'तुमचे सप्तपदी खाते तयार करा',
    authLogInTitle: 'पुन्हा स्वागत आहे — लॉगिन करा',
    authNameLabel: 'पूर्ण नाव',
    authNamePlaceholder: 'उदा. अवस्थी प्रदिप',
    authEmailLabel: 'ईमेल पत्ता',
    authEmailPlaceholder: 'awasthi.pradeep@example.com',
    authPasswordLabel: 'पासवर्ड',
    authPasswordHint: 'किमान ८ अक्षरे आवश्यक',
    authLookingForLabel: 'कोणासाठी शोधत आहात',
    authSubmitSignUp: 'खाते तयार करा व पुढे जा',
    authSubmitLogIn: 'लॉगिन करा',
    authSubmitting: 'प्रक्रिया सुरू आहे...',
    authFeature1Title: '०१. प्रगत फिल्टर्स',
    authFeature1Desc: 'वय, ठिकाण, धर्म, शिक्षण आणि व्यवसायानुसार अचूक जोडीदार शोधा.',
    authFeature2Title: '०२. सर्वोत्तम ५ जुळण्या',
    authFeature2Desc: 'तुमच्या अपेक्षांनुसार सर्वोत्तम ५ सुसंगत प्रोफाइल्स थेट डॅशबोर्डवर पहा.',
    authFeature3Title: '०३. ओळखपत्र व फोटो सुरक्षा',
    authFeature3Desc: 'प्रमाणित प्रोफाइल्स आणि संमतीशिवाय सुरक्षित असलेला फोटो प्रवेश.',
    signedInAs: 'लॉगिन:',
    logOut: 'बाहेर पडा',
    authTabAdmin: 'ऍडमिन (Admin)',
    authAdminLoginTitle: 'ऍडमिन मोड लॉगिन',
    authAdminSetupTitle: 'ऍडमिन पासवर्ड सेट करा (प्रथम वापर)',
    authAdminSetupHint:
      'प्रथमच ऍडमिन मोड वापरण्यासाठी युजरनेम Awasthi साठी तुमचा पासवर्ड सेट करा.',
    authUsernameLabel: 'युजरनेम (Username)',
    authUsernamePlaceholder: 'Awasthi',
    authAdminPasswordHint: 'किमान ६ अक्षरे',
    authSubmitAdminClaim: 'पासवर्ड सेट करा व प्रवेश करा',
    authSubmitAdminLogin: 'ऍडमिन म्हणून लॉगिन करा',
    adminRoleBadge: 'ऍडमिन मोड',
    adminPanelButton: 'ऍडमिन पॅनेल',
    adminBackToMatchmaking: 'मॅचमेकिंगकडे परत',
    adminPanelTitle: 'ऍडमिन नियंत्रण पॅनेल',
    adminPanelSubtitle:
      'प्रोफाइल्सची ओळखपत्र पडताळणी (Verified ID) आणि नोंदणीकृत युजर्स व्यवस्थापित करा.',
    adminStatTotalProfiles: 'एकूण प्रोफाइल्स',
    adminStatVerified: 'प्रमाणित प्रोफाइल्स',
    adminStatPending: 'पडताळणी प्रलंबित',
    adminStatRegisteredUsers: 'नोंदणीकृत युजर्स',
    adminProfilesListTitle: 'प्रोफाइल ओळखपत्र पडताळणी व्यवस्थापन',
    adminMembersListTitle: 'नोंदणीकृत युजर्स यादी',
    adminVerifyAction: 'प्रमाणित करा',
    adminRevokeVerifyAction: 'पडताळणी रद्द करा',
    adminNoMembersYet: 'डेटाबेसमध्ये अद्याप कोणीही नवीन युजर नोंदणीकृत झालेला नाही.',
    authTabUser: 'युजर लॉगिन',
    authUserTitle: 'वापरकर्ता लॉगिन आणि साइन अप',
    authUserSubtitle:
      'प्रत्येक युजरचा स्वतंत्र डेटाबेस असतो — कोणीही इतर युजरचा डेटा पाहू किंवा बदलू शकत नाही.',
    authUserGoogleBtn: 'Google खात्याद्वारे लॉगिन / साइन अप करा',
    authProfileSetupTitle: 'तुमची माहिती डेटाबेसमध्ये नोंदवा',
    authProfileSetupHint:
      'तुमची ही माहिती तुमच्या स्वतंत्र खात्यात जतन होईल आणि ऍडमिन पॅनेलमध्ये दिसेल.',
    authCityPlaceholder: 'उदा. पुणे',
    authProfessionPlaceholder: 'उदा. सॉफ्टवेअर इंजिनिअर',
    authSaveProfileEnter: 'डेटाबेसमध्ये जतन करा व पुढे जा',
    authAdminConnectGoogle: 'ऍडमिन Google खाते जोडा',
    authAdminConnectGoogleHint:
      'लाइव्ह डेटाबेसमधील सर्व युजर्स पाहण्यासाठी कृपया तुमचे ऍडमिन Google खाते प्रमाणित करा.',
    userDbButton: 'माझा डेटाबेस',
    userDbTitle: 'माझे खाते व डेटाबेस नोंद',
    userDbIsolationNote:
      'डेटा सुरक्षा लागू: तुम्ही फक्त तुमचाच डेटा पाहू आणि बदलू शकता. इतर कोणत्याही युजरच्या डेटामध्ये बदल करता येत नाही.',
    userDbEmailLabel: 'नोंदणीकृत ईमेल',
    userDbActivityLabel: 'तुमच्या कृती',
    userDbSaveBtn: 'माझा डेटा अद्ययावत करा',
    userDbSavedNotice: 'तुमची माहिती डेटाबेसमध्ये सुरक्षित जतन झाली आहे.',
    adminDbRefresh: 'डेटाबेस रिफ्रेश करा',
    backToHome: 'मुख्यपृष्ठ',
    landingNavFeatures: 'वैशिष्ट्ये',
    landingNavHowItWorks: 'कार्यपद्धती',
    landingNavStories: 'यशोगाथा',
    landingNavTrust: 'सुरक्षा',
    landingNavLogin: 'लॉगिन / साइन अप',
    landingHeroTitle: 'संस्कार, विश्वास आणि पारदर्शकतेवर आधारित सुयोग्य जोडीदार शोध',
    landingHeroSubtitle:
      'वय, ठिकाण, शिक्षण, व्यवसाय आणि धर्मानुसार अचूक प्रोफाइल्स फिल्टर करा. प्रत्येक वापरकर्त्याचा स्वतंत्र डेटाबेस, ओळखपत्र पडताळणी आणि सर्वोत्तम ५ सुसंगत जुळण्या एकाच ठिकाणी.',
    landingHeroPrimaryCta: 'मोफत युजर लॉगिन व नोंदणी सुरू करा',
    landingHeroAdminLink: 'ऍडमिन मोड (Awasthi)',
    landingHeroCaption: 'सन्मानजनक पारिवारिक संवाद आणि प्रमाणित प्रोफाइल्सची खात्री',
    landingStat1Value: '१४+',
    landingStat1Label: 'निवडक प्रमाणित प्रोफाइल्स',
    landingStat2Value: 'टॉप ५',
    landingStat2Label: 'रोजच्या सर्वोत्तम जुळण्या',
    landingStat3Value: '१००%',
    landingStat3Label: 'स्वतंत्र युजर डेटाबेस सुरक्षा',
    landingStat4Value: 'Aadhaar',
    landingStat4Label: 'ओळखपत्र व फोटो गोपनीयता',
    landingFeaturesTitle: 'संपूर्ण आणि आधुनिक विवाह जुळणी व्यासपीठ',
    landingFeaturesSubtitle:
      'फक्त यादी दाखवण्याऐवजी तुमच्या कौटुंबिक अपेक्षांशी जुळणारे योग्य जोडीदार पारदर्शक निकषांसह शोधण्यास मदत करते.',
    landingCap1Title: '०१. प्रगत बहु-निकष शोध आणि सर्वोत्तम ५ जुळण्या',
    landingCap1Desc:
      'वय मर्यादा, शहर, धर्म, शिक्षण, व्यवसाय आणि उत्पन्नानुसार तात्काळ फिल्टर करा. तुमच्या अपेक्षांशी सर्वाधिक जुळणारी सर्वोत्तम ५ प्रोफाइल्स स्पष्ट गुणांसह डॅशबोर्डवर पहा.',
    landingCap2Title: '०२. ओळखपत्र पडताळणी आणि फोटो संरक्षण',
    landingCap2Desc:
      'प्रमाणित सदस्यांवर स्पष्ट Verified बॅज दिसतो आणि प्रोफाइल फोटो फक्त वापरकर्त्याच्या संमतीनंतरच उघडले जातात.',
    landingCap3Title: '०३. प्रत्येक युजरसाठी स्वतंत्र डेटाबेस सुरक्षा',
    landingCap3Desc:
      'तुमची प्रोफाइल, निवडलेले प्रस्ताव आणि पसंती स्वतंत्र क्लाउड डेटाबेसमध्ये जतन राहते — इतर कोणताही युजर तुमचा डेटा पाहू किंवा बदलू शकत नाही.',
    landingCap4Title: '०४. समर्पित ऍडमिन नियंत्रण पॅनेल',
    landingCap4Desc:
      'ऍडमिन मोडद्वारे नवीन नोंदणीकृत युजर्सची माहिती तपासता येते आणि ओळखपत्र पडताळणी (Verified ID) तात्काळ मंजूर करता येते.',
    landingHowTitle: 'तीन सोप्या टप्प्यांत सुरुवात करा',
    landingStep1Title: '०१. स्वतंत्र युजर खाते तयार करा',
    landingStep1Desc:
      'Google खात्याद्वारे सुरक्षित लॉगिन करून तुमचे नाव, शहर, व्यवसाय आणि जोडीदाराची अपेक्षा डेटाबेसमध्ये नोंदवा.',
    landingStep2Title: '०२. अपेक्षा सेट करा व फिल्टर्स वापरा',
    landingStep2Desc:
      'ठिकाण, शिक्षण, व्यवसाय आणि धर्मानुसार शोध गाळा; डॅशबोर्डवरील सर्वोत्तम ५ जुळण्या तपासा.',
    landingStep3Title: '०३. पसंती पाठवा व संवाद सुरू करा',
    landingStep3Desc:
      'प्रोफाइल जतन करा, बायोडाटाची तुलना करा आणि फोटो किंवा पसंतीचा प्रस्ताव पाठवून कुटुंबाशी संवाद साधा.',
    landingStoriesTitle: 'सप्तपदीद्वारे जुळलेली नाती',
    landingStoriesSubtitle: 'पारदर्शक निकष आणि कौटुंबिक विश्वासातून जुळलेल्या काही सत्य कथा.',
    landingStory1Names: 'प्रणव आणि अदिती',
    landingStory1Meta: 'पुणे · डिसेंबर २०२५',
    landingStory1Quote:
      'फिल्टर्स आणि टॉप ५ मॅचमेकिंगमुळे दोघांच्याही करिअर व कौटुंबिक अपेक्षा सहज जुळल्या. पहिल्याच भेटीत दोन्ही कुटुंबांत सकारात्मक संवाद झाला.',
    landingStory2Names: 'सिद्धार्थ आणि कावेरी',
    landingStory2Meta: 'नाशिक ते मुंबई · जानेवारी २०२६',
    landingStory2Quote:
      'फोटो गोपनीयता आणि Verified ओळखपत्र पडताळणीमुळे आमच्या कुटुंबाला पूर्ण विश्वास वाटला. सुरक्षित वातावरणात योग्य जोडीदार मिळाला.',
    landingCtaTitle: 'तुमचा सुयोग्य जोडीदार शोध आजच सुरू करा',
    landingCtaDesc:
      'कोणत्याही अडथळ्याशिवाय थेट प्रोफाइल्स पहा किंवा मोफत नोंदणी करून तुमचा बायोडाटा जोडा.',
    landingCtaButton: 'मोफत प्रोफाइल नोंदवा',
    landingNavBrowse: 'प्रोफाइल्स पहा',
    landingNavRegisterFree: 'मोफत नोंदणी',
    quickSearchTitle: 'झटपट जोडीदार शोध',
    quickSearchLookingFor: 'मी शोधत आहे',
    quickSearchAgeFrom: 'किमान वय',
    quickSearchAgeTo: 'कमाल वय',
    quickSearchCta: 'जोडीदार शोधा',
    featuredTitle: 'निवडक प्रमाणित प्रोफाइल्स',
    featuredSubtitle:
      'लॉगिन न करताही तात्काळ प्रोफाइल्स पहा — संपूर्ण बायोडाटा, शिक्षण आणि कौटुंबिक माहितीसह.',
    exploreAllProfiles: 'सर्व १४+ प्रोफाइल्स पहा',
    directoryTitle: 'शहर, समाज आणि भाषेनुसार शोधा',
    directorySubtitle: 'तुमच्या पसंतीच्या शहर किंवा समाजावर क्लिक करून थेट जुळणारे प्रोफाइल्स पहा.',
    directoryByCity: 'प्रमुख शहरे',
    directoryByCommunity: 'समाज / समुदाय',
    directoryByTongue: 'मातृभाषा',
    guestBrowseBadge: 'अतिथी मोड (Guest)',
    registerFreeCta: 'मोफत नोंदणी / लॉगिन',
    memberLoginCta: 'सदस्य लॉगिन',
    demoLoginBtn: 'एक-क्लिक डेमो लॉगिन (अवस्थी प्रदिप)',
    localRegTab: 'मोफत प्रोफाइल नोंदवा',
    localLoginTab: 'सदस्य लॉगिन',
    localGoogleSectionHint: 'किंवा Google खात्याद्वारे थेट क्लाउड सिंक लॉगिन करा',
    regProfileGenderLabel: 'तुमची स्वतःची प्रोफाइल',
    regAgeLabel: 'वय',
    regEducationLabel: 'शिक्षण (उदा. B.E., MBA)',
    regPhoneOrEmailNote: 'तुमची प्रोफाइल व पसंती यादी सुरक्षितपणे जतन केली जाते.',
    createProfileBtn: '+ प्रोफाइल तयार करा',
    editMyProfileBtn: 'माझी प्रोफाइल संपादित करा',
    createProfileTitle: 'तुमची स्वतःची विवाह प्रोफाइल तयार करा',
    editProfileTitle: 'तुमची प्रोफाइल व फोटो अद्ययावत करा',
    createProfileSubtitle:
      'तुमचा फोटो अपलोड करा आणि वैयक्तिक, शैक्षणिक, व्यवसाय व कौटुंबिक माहिती भरा — तुमची प्रोफाइल लगेच यादीत दिसेल.',
    photoUploadLabel: 'प्रोफाइल फोटो अपलोड करा',
    photoUploadSelectBtn: 'फोटो निवडा (Upload Photo)',
    photoUploadChangeBtn: 'फोटो बदला',
    photoUploadRemoveBtn: 'फोटो काढा',
    photoUploadHint: 'JPG, PNG किंवा WebP फोटो (थेट डिव्हाइसवरून निवडा)',
    photoPublicToggleLabel: 'प्रोफाइल कार्डवर माझा फोटो सर्वांना दाखवा',
    photoUploadErrorType: 'कृपया फक्त इमेज फाईल (JPG, PNG, WebP) निवडा.',
    photoUploadErrorSize: 'फोटोची साईझ १२ MB पेक्षा कमी असावी.',
    companyLabel: 'कंपनी / संस्था',
    annualIncomeLakhLabel: 'वार्षिक उत्पन्न (लाख ₹ मध्ये)',
    heightCmLabel: 'उंची',
    bioLabel: 'स्वतःबद्दल माहिती (About Me)',
    bioPlaceholder: 'उदा. तुमचा स्वभाव, शिक्षण, काम आणि कुटुंबाबाबत थोडक्यात माहिती लिहा...',
    partnerExpPlaceholder: 'उदा. सुशिक्षित, समजूतदार व कुटुंबवत्सल जोडीदाराची अपेक्षा...',
    saveMyProfileBtn: 'प्रोफाइल व फोटो जतन करा',
    myProfileSavedToast: 'तुमची प्रोफाइल फोटोसह यादीत जोडली गेली आहे!',
    myProfileUpdatedToast: 'तुमची प्रोफाइल माहिती अद्ययावत झाली आहे.',
    downloadBiodataPdfBtn: 'बायोडाटा PDF जतन करा',
    downloadingPdfBtn: 'PDF तयार होत आहे...',
    biodataPdfTitle: 'विवाह बायोडाटा',
    biodataPdfSavedToast: 'तुमचा बायोडाटा PDF स्वरूपात सेव्ह झाला आहे!',
    mhLocationSection: 'महाराष्ट्र पत्ता (जिल्हा → तालुका → गाव)',
    districtLabel: '१. जिल्हा',
    talukaLabel: '२. तालुका',
    villageLabel: '३. गाव / शहर',
    selectDistrictPlaceholder: '-- जिल्हा निवडा --',
    selectTalukaPlaceholder: '-- तालुका निवडा --',
    selectTalukaDisabledPlaceholder: 'अगोदर जिल्हा निवडा',
    selectVillagePlaceholder: '-- गाव निवडा --',
    selectVillageDisabledPlaceholder: 'अगोदर तालुका निवडा',
    otherVillageOption: 'इतर गाव (नाव टाइप करा)',
    customVillagePlaceholder: 'तुमच्या गावाचे नाव लिहा...',
    otherCasteOption: 'इतर जात (नाव टाइप करा)',
    customCastePlaceholder: 'तुमची जात / समाज लिहा...',
    genderLabel: 'लिंग / प्रोफाइल',
    birthDetailsSection: 'जन्म व पत्रिका तपशील',
    birthDateLabel: 'जन्म तारीख',
    birthTimeLabel: 'जन्म वेळ',
    birthPlaceLabel: 'जन्म गाव / ठिकाण',
    birthPlacePlaceholder: 'उदा. पुणे, महाराष्ट्र',
  },
  en: {
    brand: 'Saptapadi',
    navDiscover: 'Discover',
    navMatches: 'Best Matches',
    navShortlisted: 'Shortlisted',
    navInterests: 'Interests',
    ctaPreferences: 'Partner Preferences',
    heroTitle: 'Thoughtful Matchmaking for Meaningful Partnerships',
    heroSubtitle:
      'Refine verified profiles by age range, location, education, occupation, and religion with transparent compatibility matching.',
    searchPlaceholder: 'Search by name, city, occupation, religion, degree, or ID...',
    all: 'All',
    bride: 'Female',
    groom: 'Male',
    filtersTitle: 'Search Filters',
    resetFilters: 'Reset',
    lookingFor: 'Looking For',
    ageRange: 'Age Range (Years)',
    heightRange: 'Height',
    cityLabel: 'Location / City',
    religionLabel: 'Religion',
    communityLabel: 'Caste / Community',
    motherTongueLabel: 'Mother Tongue',
    educationLabel: 'Education',
    occupationLabel: 'Occupation',
    maritalStatusLabel: 'Marital Status',
    dietLabel: 'Dietary Preference',
    minIncomeLabel: 'Minimum Annual Income',
    verifiedOnly: 'Verified ID Profiles Only',
    withPhotoOnly: 'Profiles With Photos Only',
    sortBy: 'Sort by',
    sortBestMatch: 'Best Match',
    sortNewest: 'Newest First',
    sortAgeAsc: 'Age: Low to High',
    sortIncomeDesc: 'Income: High to Low',
    profilesFound: 'profiles found',
    matchLabel: 'Match',
    verifiedText: 'Verified',
    photoProtectedTitle: 'Photo Protected',
    photoProtectedHint: 'Visible upon request approval',
    requestPhoto: 'Request Photo',
    photoRequested: 'Photo Requested',
    sendInterest: 'Send Interest',
    interestSent: 'Interest Sent',
    shortlist: 'Shortlist',
    shortlisted: 'Shortlisted',
    compare: 'Compare',
    comparing: 'In Compare',
    viewBiodata: 'View Full Biodata',
    yearsShort: 'yrs',
    compatibilityTitle: 'Compatibility Breakdown',
    criteriaMatched: 'criteria matched',
    aboutSection: 'About',
    careerSection: 'Education & Occupation',
    familySection: 'Family Background',
    horoscopeSection: 'Horoscope & Lifestyle',
    partnerExpectationSection: 'Partner Expectations',
    hobbiesLabel: 'Interests & Hobbies',
    fatherLabel: 'Father',
    motherLabel: 'Mother',
    siblingsLabel: 'Siblings',
    familyTypeLabel: 'Family Type',
    nativePlaceLabel: 'Native Place',
    rashiLabel: 'Rashi (Moon Sign)',
    nakshatraLabel: 'Nakshatra',
    manglikLabel: 'Manglik Status',
    anyOption: 'Any / Open',
    nonManglik: 'Non-Manglik Only',
    manglikOnly: 'Manglik Only',
    prefModalTitle: 'Your Partner Preferences',
    prefModalSubtitle:
      'Set your ideal partner criteria below — your Top 5 dashboard matches and scores update immediately.',
    savePreferences: 'Save Preferences',
    applyFilters: 'Apply Filters',
    noResultsTitle: 'No profiles match your current filters',
    noResultsDesc: 'Try broadening your location, occupation, or religion selections, or reset all filters.',
    compareDrawerTitle: 'Compare Profiles',
    clearCompare: 'Clear',
    openCompare: 'Compare Now',
    sentInterestsTitle: 'Interests You Sent',
    receivedInterestsTitle: 'Incoming Proposals',
    acceptProposal: 'Accept Interest',
    acceptedStatus: 'Accepted',
    pendingStatus: 'Awaiting Response',
    emptyShortlistTitle: 'No shortlisted profiles yet',
    emptyShortlistDesc: 'Use the Shortlist button on any profile to keep track of top candidates.',
    emptyInterestsTitle: 'No interests sent yet',
    emptyInterestsDesc: 'Send an interest to start a respectful conversation with matching families.',
    sendWithNote: 'Send Interest with Note',
    notePlaceholder: 'e.g. We liked your profile and family values, would love to connect...',
    close: 'Close',
    mobileFilters: 'Filters',
    topFiveTitle: 'Top 5 Compatible Matches for You',
    topFiveSubtitle:
      'Suggested automatically by comparing your preferences across age, location, religion, education, and occupation',
    adjustPreferences: 'Refine Preferences',
    loadingResults: 'Filtering profiles...',
    errorResults: 'Could not reach the matchmaking service. Please try again.',
    retry: 'Retry',
    rankPrefix: '#',
    verifiedTooltipTitle: 'ID Verified Profile',
    verifiedTooltipDesc:
      'Identity confirmed via government-issued photo ID (Aadhaar or Passport) and live selfie check by our trust team.',
    activitySectionTitle: 'Recent Activity (Profile Views & Photo Requests)',
    viewedYourProfile: 'viewed your profile',
    sentPhotoRequest: 'sent a photo request',
    approvePhoto: 'Approve Photo',
    photoApprovedLabel: 'Photo Approved',
    markAllRead: 'Mark all read',
    viewInInterests: 'View Interests',
    toastInterestSentTitle: 'Interest Sent',
    toastPhotoRequestedTitle: 'Photo Request Sent',
    authTabSignUp: 'Sign Up',
    authTabLogIn: 'Log In',
    authSignUpTitle: 'Create your Saptapadi account',
    authLogInTitle: 'Welcome back — Log in',
    authNameLabel: 'Full Name',
    authNamePlaceholder: 'e.g. Awasthi Pradeep',
    authEmailLabel: 'Email Address',
    authEmailPlaceholder: 'awasthi.pradeep@example.com',
    authPasswordLabel: 'Password',
    authPasswordHint: 'Minimum 8 characters',
    authLookingForLabel: 'Looking For',
    authSubmitSignUp: 'Create Account & Explore',
    authSubmitLogIn: 'Log In to Saptapadi',
    authSubmitting: 'Please wait...',
    authFeature1Title: '01. Advanced Search Filters',
    authFeature1Desc: 'Refine matches by age range, location, religion, education, and occupation.',
    authFeature2Title: '02. Top 5 Matchmaking',
    authFeature2Desc: 'Get the top 5 most compatible profiles ranked transparently on your dashboard.',
    authFeature3Title: '03. Verified & Privacy-First',
    authFeature3Desc: 'ID-verified member badges and request-based photo protection.',
    signedInAs: 'Signed in as',
    logOut: 'Log out',
    authTabAdmin: 'Admin',
    authAdminLoginTitle: 'Admin Mode Login',
    authAdminSetupTitle: 'Set Up Admin Password (First Run)',
    authAdminSetupHint:
      'Set the admin password for username Awasthi to unlock Admin Mode.',
    authUsernameLabel: 'Username',
    authUsernamePlaceholder: 'Awasthi',
    authAdminPasswordHint: 'Minimum 6 characters',
    authSubmitAdminClaim: 'Save Admin Password & Enter',
    authSubmitAdminLogin: 'Log In as Admin',
    adminRoleBadge: 'Admin Mode',
    adminPanelButton: 'Admin Panel',
    adminBackToMatchmaking: 'Back to Matchmaking',
    adminPanelTitle: 'Admin Control Panel',
    adminPanelSubtitle:
      'Manage profile ID verification badges and monitor registered member accounts.',
    adminStatTotalProfiles: 'Total Profiles',
    adminStatVerified: 'Verified Profiles',
    adminStatPending: 'Pending Verification',
    adminStatRegisteredUsers: 'Registered Users',
    adminProfilesListTitle: 'Profile Verification Management',
    adminMembersListTitle: 'Registered Users',
    adminVerifyAction: 'Approve Verification',
    adminRevokeVerifyAction: 'Revoke Verification',
    adminNoMembersYet: 'No users have registered in the database yet.',
    authTabUser: 'User Login',
    authUserTitle: 'User Login & Sign Up',
    authUserSubtitle:
      'Every user gets an isolated database record — no user can view or alter another user’s data.',
    authUserGoogleBtn: 'Continue with Google (User Login)',
    authProfileSetupTitle: 'Complete Your Database Profile',
    authProfileSetupHint:
      'Saved securely to your personal database record and visible in the Admin dashboard.',
    authCityPlaceholder: 'e.g. Pune',
    authProfessionPlaceholder: 'e.g. Software Engineer',
    authSaveProfileEnter: 'Save to Database & Enter',
    authAdminConnectGoogle: 'Verify Admin Google Account',
    authAdminConnectGoogleHint:
      'Verify your Admin Google account to inspect registered users and manage the live database.',
    userDbButton: 'My Database',
    userDbTitle: 'My Account & Database Record',
    userDbIsolationNote:
      'Strict isolation active: You can only view and update your own database record. Other users’ data is completely protected.',
    userDbEmailLabel: 'Registered Email',
    userDbActivityLabel: 'Your Activity',
    userDbSaveBtn: 'Update My Record',
    userDbSavedNotice: 'Your record has been saved to the database.',
    adminDbRefresh: 'Refresh Database',
    backToHome: 'Home',
    landingNavFeatures: 'Features',
    landingNavHowItWorks: 'How It Works',
    landingNavStories: 'Stories',
    landingNavTrust: 'Privacy',
    landingNavLogin: 'Log In / Sign Up',
    landingHeroTitle: 'Thoughtful Matchmaking Built on Trust and Family Values',
    landingHeroSubtitle:
      'Filter verified profiles by age range, location, education, occupation, and religion — backed by transparent Top 5 compatibility scoring and isolated per-user database privacy.',
    landingHeroPrimaryCta: 'Get Started — User Login & Sign Up',
    landingHeroAdminLink: 'Admin Mode (Awasthi)',
    landingHeroCaption: 'Respectful family conversations with verified member identity',
    landingStat1Value: '14+',
    landingStat1Label: 'Curated & Verified Profiles',
    landingStat2Value: 'Top 5',
    landingStat2Label: 'Compatible Matches Ranked',
    landingStat3Value: '100%',
    landingStat3Label: 'Isolated Per-User Database',
    landingStat4Value: 'ID Check',
    landingStat4Label: 'Verified Badges & Photo Privacy',
    landingFeaturesTitle: 'A Complete Matrimonial Platform Designed for Clarity',
    landingFeaturesSubtitle:
      'Move beyond endless scrolling with structured filters, transparent match scores, and strict privacy controls.',
    landingCap1Title: '01. Advanced Multi-Criteria Search & Top 5 Matchmaking',
    landingCap1Desc:
      'Filter profiles in real time by age range, location, religion, education, and occupation while our compatibility engine surfaces your Top 5 best-aligned matches on the dashboard.',
    landingCap2Title: '02. ID Verification & Request-Based Photo Privacy',
    landingCap2Desc:
      'Members verified with government photo ID carry a clear Verified badge, while personal photos remain protected until approved.',
    landingCap3Title: '03. Strict Per-User Database Isolation',
    landingCap3Desc:
      'Your profile, preferences, shortlist, and sent interests are stored in your own secured database path — other users cannot view or modify your records.',
    landingCap4Title: '04. Dedicated Admin Oversight Panel',
    landingCap4Desc:
      'Switch into Admin Mode to inspect newly registered users in real time and approve or revoke member ID verification statuses.',
    landingHowTitle: 'Begin in Three Simple Steps',
    landingStep1Title: '01. Create Your User Account',
    landingStep1Desc:
      'Sign in securely with Google and save your name, city, occupation, and partner expectations to your personal database record.',
    landingStep2Title: '02. Refine Preferences & Filters',
    landingStep2Desc:
      'Customize your age, location, religion, education, and occupation criteria and review your Top 5 dashboard matches.',
    landingStep3Title: '03. Shortlist, Compare & Connect',
    landingStep3Desc:
      'Compare up to three biodatas side by side, request photo access, and send thoughtful interest notes.',
    landingStoriesTitle: 'Meaningful Partnerships Formed on Saptapadi',
    landingStoriesSubtitle: 'Real stories of families connecting through shared values and transparent expectations.',
    landingStory1Names: 'Pranav & Aditi',
    landingStory1Meta: 'Pune · December 2025',
    landingStory1Quote:
      'The structured filters and Top 5 compatibility breakdown helped both our families align quickly on career goals and values.',
    landingStory2Names: 'Siddharth & Kaveri',
    landingStory2Meta: 'Nashik & Mumbai · January 2026',
    landingStory2Quote:
      'Request-based photo privacy and verified ID badges gave our parents complete peace of mind from day one.',
    landingCtaTitle: 'Ready to Find a Compatible Life Partner?',
    landingCtaDesc:
      'Browse verified profiles right away or create your free matrimonial profile in under a minute.',
    landingCtaButton: 'Register Free Now',
    landingNavBrowse: 'Browse Profiles',
    landingNavRegisterFree: 'Register Free',
    quickSearchTitle: 'Quick Partner Search',
    quickSearchLookingFor: 'Looking for',
    quickSearchAgeFrom: 'Age from',
    quickSearchAgeTo: 'to',
    quickSearchCta: "Let's Begin",
    featuredTitle: 'Featured Verified Profiles',
    featuredSubtitle:
      'Explore curated profiles immediately — view full biodatas, education, family details, and compatibility.',
    exploreAllProfiles: 'Explore All 14+ Profiles',
    directoryTitle: 'Browse Matches by City, Community & Language',
    directorySubtitle: 'Select any city, community, or mother tongue to jump straight to matching profiles.',
    directoryByCity: 'Top Cities',
    directoryByCommunity: 'Communities',
    directoryByTongue: 'Mother Tongues',
    guestBrowseBadge: 'Guest Preview',
    registerFreeCta: 'Register Free / Log In',
    memberLoginCta: 'Member Login',
    demoLoginBtn: 'One-Click Demo Member (Awasthi Pradeep)',
    localRegTab: 'Register Free',
    localLoginTab: 'Member Login',
    localGoogleSectionHint: 'Or sign in with Google for cloud sync',
    regProfileGenderLabel: 'Creating Profile As',
    regAgeLabel: 'Age',
    regEducationLabel: 'Degree (e.g. B.E., MBA)',
    regPhoneOrEmailNote: 'Your profile, shortlist, and preferences are saved securely in your browser.',
    createProfileBtn: '+ Create Profile',
    editMyProfileBtn: 'Edit My Profile',
    createProfileTitle: 'Create Your Own Matrimonial Profile',
    editProfileTitle: 'Update Your Profile & Photo',
    createProfileSubtitle:
      'Upload your photo and fill in your personal, education, career, and family details — your profile appears in the directory immediately.',
    photoUploadLabel: 'Upload Profile Photo',
    photoUploadSelectBtn: 'Upload Photo',
    photoUploadChangeBtn: 'Change Photo',
    photoUploadRemoveBtn: 'Remove',
    photoUploadHint: 'JPG, PNG, or WebP from your device',
    photoPublicToggleLabel: 'Show my photo on the profile card',
    photoUploadErrorType: 'Please select a valid image file (JPG, PNG, WebP).',
    photoUploadErrorSize: 'Please choose an image smaller than 12 MB.',
    companyLabel: 'Company / Organization',
    annualIncomeLakhLabel: 'Annual Income (₹ LPA)',
    heightCmLabel: 'Height',
    bioLabel: 'About Me',
    bioPlaceholder: 'Share a short introduction about your background, work, and values...',
    partnerExpPlaceholder: 'Describe what you are looking for in a life partner...',
    saveMyProfileBtn: 'Save Profile & Photo',
    myProfileSavedToast: 'Your profile & photo have been added to Saptapadi!',
    myProfileUpdatedToast: 'Your profile details have been updated.',
    downloadBiodataPdfBtn: 'Save Biodata PDF',
    downloadingPdfBtn: 'Generating PDF...',
    biodataPdfTitle: 'Matrimonial Biodata',
    biodataPdfSavedToast: 'Biodata PDF downloaded successfully!',
    mhLocationSection: 'Maharashtra Address (District → Taluka → Village)',
    districtLabel: '1. District',
    talukaLabel: '2. Taluka',
    villageLabel: '3. Village / Town',
    selectDistrictPlaceholder: '-- Select District --',
    selectTalukaPlaceholder: '-- Select Taluka --',
    selectTalukaDisabledPlaceholder: 'Select district first',
    selectVillagePlaceholder: '-- Select Village --',
    selectVillageDisabledPlaceholder: 'Select taluka first',
    otherVillageOption: 'Other Village (Type Name)',
    customVillagePlaceholder: 'Enter your village name...',
    otherCasteOption: 'Other Caste (Type Name)',
    customCastePlaceholder: 'Enter your caste / community...',
    genderLabel: 'Gender',
    birthDetailsSection: 'Birth & Horoscope Details',
    birthDateLabel: 'Date of Birth',
    birthTimeLabel: 'Birth Time',
    birthPlaceLabel: 'Birth Place',
    birthPlacePlaceholder: 'e.g. Pune, Maharashtra',
  },
};

export function translateReligion(value: string, lang: Language): string {
  return translateReligionOption(value, lang);
}

export function translateOccupation(value: string, lang: Language): string {
  if (lang === 'en') return value;
  const map: Record<string, string> = {
    'Technology & Engineering': 'तंत्रज्ञान व अभियांत्रिकी',
    'Healthcare & Medical': 'वैद्यकीय व आरोग्य सेवा',
    'Finance & Consulting': 'वित्त व सल्लागार',
    'Architecture & Design': 'वास्तुकला व डिझाइन',
    'Public Service & Law': 'प्रशासन व कायदा',
  };
  return map[value] ?? value;
}

export function translateCommunity(value: string, lang: Language): string {
  return translateCasteOption(value, lang);
}

export function translateCity(value: string, lang: Language): string {
  if (lang === 'en') return value;
  const map: Record<string, string> = {
    Pune: 'पुणे',
    Mumbai: 'मुंबई',
    Bengaluru: 'बंगळुरू',
    Nashik: 'नाशिक',
    Nagpur: 'नागपूर',
    Kolhapur: 'कोल्हापूर',
    Hyderabad: 'हैदराबाद',
    'Delhi NCR': 'दिल्ली एनसीआर',
  };
  return map[value] ?? value;
}

export function translateTongue(value: string, lang: Language): string {
  if (lang === 'en') return value;
  const map: Record<string, string> = {
    Marathi: 'मराठी',
    Hindi: 'हिंदी',
    Kannada: 'कन्नड',
    Konkani: 'कोंकणी',
    Punjabi: 'पंजाबी',
  };
  return map[value] ?? value;
}

export function translateEducation(value: string, lang: Language): string {
  if (lang === 'en') return value;
  const map: Record<string, string> = {
    'Engineering & Tech': 'अभियांत्रिकी व तंत्रज्ञान',
    Medical: 'वैद्यकीय',
    'Finance & Management': 'वित्त व व्यवस्थापन',
    'Architecture & Design': 'वास्तुकला व डिझाइन',
    'Civil Services & Arts': 'प्रशासन व कला',
  };
  return map[value] ?? value;
}

export function translateMaritalStatus(value: string, lang: Language): string {
  if (lang === 'en') return value;
  const map: Record<string, string> = {
    'Never Married': 'अविवाहित',
    Divorced: 'घटस्फोटित',
    Widowed: 'विधुर / विधवा',
  };
  return map[value] ?? value;
}

export function translateDiet(value: string, lang: Language): string {
  if (lang === 'en') return value;
  const map: Record<string, string> = {
    Vegetarian: 'शाकाहारी',
    Eggetarian: 'अंडी-शाकाहारी',
    'Non-Vegetarian': 'मांसाहारी',
  };
  return map[value] ?? value;
}

export function formatBirthDate(
  birthDate: string | undefined,
  age: number,
  lang: Language
): string {
  const clean = (birthDate ?? '').trim();
  if (!clean) {
    const approxYear = new Date().getFullYear() - age;
    return lang === 'mr' ? `${approxYear} (वय ${age} वर्षे)` : `${approxYear} (Age ${age})`;
  }
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean);
  if (isoMatch) {
    const year = Number(isoMatch[1]);
    const month = Number(isoMatch[2]) - 1;
    const day = Number(isoMatch[3]);
    const dateObj = new Date(year, month, day);
    if (!Number.isNaN(dateObj.getTime())) {
      return dateObj.toLocaleDateString(lang === 'mr' ? 'mr-IN' : 'en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    }
  }
  return clean;
}

export function formatBirthTime(
  birthTime: string | undefined,
  lang: Language
): string {
  const clean = (birthTime ?? '').trim();
  if (!clean) {
    return lang === 'mr' ? 'नोंदवलेली नाही' : 'Not specified';
  }
  const match24 = /^(\d{1,2}):(\d{2})$/.exec(clean);
  if (match24) {
    const h = Number(match24[1]);
    const m = match24[2];
    if (h >= 0 && h <= 23) {
      if (lang === 'mr') {
        const period =
          h < 6 ? 'मध्यरात्र / पहाट' : h < 12 ? 'सकाळी' : h < 16 ? 'दुपारी' : h < 20 ? 'संध्याकाळी' : 'रात्री';
        const h12 = h % 12 === 0 ? 12 : h % 12;
        return `${period} ${String(h12).padStart(2, '0')}:${m}`;
      }
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return `${String(h12).padStart(2, '0')}:${m} ${ampm}`;
    }
  }
  return clean;
}

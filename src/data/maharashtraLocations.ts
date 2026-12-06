import type { Language } from '../types/matrimony';

export interface MaharashtraVillage {
  en: string;
  mr: string;
}

export interface MaharashtraTaluka {
  en: string;
  mr: string;
  villages: MaharashtraVillage[];
}

export interface MaharashtraDistrict {
  en: string;
  mr: string;
  talukas: MaharashtraTaluka[];
}

type RawTalukaTuple = [en: string, mr: string, villages: Array<[string, string]>];

function buildTalukas(rows: RawTalukaTuple[]): MaharashtraTaluka[] {
  return rows.map(([en, mr, vList]) => ({
    en,
    mr,
    villages: vList.map(([ven, vmr]) => ({ en: ven, mr: vmr })),
  }));
}

export const MAHARASHTRA_DISTRICTS: MaharashtraDistrict[] = [
  {
    en: 'Ahilyanagar',
    mr: 'अहिल्यानगर',
    talukas: buildTalukas([
      ['Nagar', 'नगर', [['Ahilyanagar', 'अहिल्यानगर'], ['Bhingar', 'भिंगार'], ['Walki', 'वाळकी'], ['Chas', 'चास'], ['Jeur', 'जेऊर'], ['Burhanagar', 'बुऱ्हाणनगर']]],
      ['Akole', 'अकोले', [['Akole', 'अकोले'], ['Rajur', 'राजूर'], ['Bhandardara', 'भंडारदरा'], ['Kotul', 'कोतुळ'], ['Samsherpur', 'समशेरपूर'], ['Kalas', 'कळस']]],
      ['Jamkhed', 'जामखेड', [['Jamkhed', 'जामखेड'], ['Kharda', 'खर्डा'], ['Aroni', 'आरोणी'], ['Jawala', 'जवळा'], ['Nannaj', 'नान्नज']]],
      ['Karjat', 'कर्जत', [['Karjat', 'कर्जत'], ['Mirajgaon', 'मिरजगाव'], ['Rashin', 'राशीन'], ['Khed', 'खेड'], ['Bhambora', 'भांबोरा']]],
      ['Kopargaon', 'कोपरगाव', [['Kopargaon', 'कोपरगाव'], ['Pohegaon', 'पोहेगाव'], ['Sanjivani', 'संजीवनी'], ['Yesgaon', 'येसगाव'], ['Kumbhari', 'कुंभारी']]],
      ['Newasa', 'नेवासा', [['Newasa', 'नेवासा'], ['Newasa Phata', 'नेवासा फाटा'], ['Kukana', 'कुकाणा'], ['Sonai', 'सोनई'], ['Bhende', 'भेंडे'], ['Chanda', 'चांदा']]],
      ['Parner', 'पारनेर', [['Parner', 'पारनेर'], ['Supa', 'सुपा'], ['Takali Dhokeshwar', 'टाकळी ढोकेश्वर'], ['Kanhoor Pathar', 'कान्हूर पठार'], ['Nighoj', 'निघोज']]],
      ['Pathardi', 'पाथर्डी', [['Pathardi', 'पाथर्डी'], ['Tisgaon', 'तिसगाव'], ['Madhi', 'मढी'], ['Karanji', 'करंजी'], ['Mohote', 'मोहोटे']]],
      ['Rahata', 'राहाता', [['Rahata', 'राहाता'], ['Shirdi', 'शिर्डी'], ['Loni', 'लोणी'], ['Pravaranagar', 'प्रवरानगर'], ['Puntamba', 'पुणतांबा'], ['Nimgaon Korhale', 'निमगाव कोऱ्हाळे']]],
      ['Rahuri', 'राहुरी', [['Rahuri', 'राहुरी'], ['Deolali Pravara', 'देवळाली प्रवरा'], ['Vambori', 'वांबोरी'], ['Taklimiya', 'टाकळीमिया'], ['Baragaon Nandur', 'बारागाव नांदूर']]],
      ['Sangamner', 'संगमनेर', [['Sangamner', 'संगमनेर'], ['Ghargaon', 'घारगाव'], ['Ashwi', 'आश्वी'], ['Talegaon Dighe', 'तळेगाव दिघे'], ['Sakur', 'साकूर']]],
      ['Shevgaon', 'शेवगाव', [['Shevgaon', 'शेवगाव'], ['Bodhegaon', 'बोधेगाव'], ['Chapadgaon', 'चापडगाव'], ['Ghotan', 'घोटण'], ['Erandgaon', 'एरंडगाव']]],
      ['Shrigonda', 'श्रीगोंदा', [['Shrigonda', 'श्रीगोंदा'], ['Belwandi', 'बेलवंडी'], ['Kashti', 'काष्टी'], ['Madhewadgaon', 'माढेवडगाव'], ['Kolgaon', 'कोळगाव']]],
      ['Shrirampur', 'श्रीरामपूर', [['Shrirampur', 'श्रीरामपूर'], ['Belapur', 'बेलापूर'], ['Haregaon', 'हरेगाव'], ['Takalibhan', 'टाकळीभान'], ['Undirgaon', 'उंदीरगाव']]],
    ]),
  },
  {
    en: 'Akola',
    mr: 'अकोला',
    talukas: buildTalukas([
      ['Akola', 'अकोला', [['Akola', 'अकोला'], ['Borgaon Manju', 'बोरगाव मंजू'], ['Ugaon', 'उगाव'], ['Kapshi', 'कापशी'], ['Kinkhed', 'किनखेड']]],
      ['Akot', 'अकोट', [['Akot', 'अकोट'], ['Hiwarkhed', 'हिवरखेड'], ['Umara', 'उमरा'], ['Mundgaon', 'मुंडगाव'], ['Chohotta', 'चोहोट्टा']]],
      ['Balapur', 'बाळापूर', [['Balapur', 'बाळापूर'], ['Paturda', 'पातुर्डा'], ['Ural', 'उरळ'], ['Wadegaon', 'वाडेगाव'], ['Nimbhora', 'निंभोरा']]],
      ['Barshitakli', 'बार्शीटाकळी', [['Barshitakli', 'बार्शीटाकळी'], ['Pinjar', 'पिंजर'], ['Mahan', 'महान'], ['Kanzara', 'कंझारा'], ['Rajanda', 'राजंदा']]],
      ['Murtijapur', 'मूर्तिजापूर', [['Murtijapur', 'मूर्तिजापूर'], ['Mana', 'माना'], ['Karanja', 'कारंजा'], ['Kurum', 'कुरुम'], ['Sirso', 'सिरसो']]],
      ['Patur', 'पातूर', [['Patur', 'पातूर'], ['Channi', 'चान्नी'], ['Alegaon', 'आलेगाव'], ['Sasti', 'सास्ती'], ['Tulanga', 'तुलंगा']]],
      ['Telhara', 'तेल्हारा', [['Telhara', 'तेल्हारा'], ['Adgaon', 'आडगाव'], ['Malegaon Bazar', 'मालेगाव बाजार'], ['Danapur', 'दानापूर'], ['Pathardi', 'पाथर्डी']]],
    ]),
  },
  {
    en: 'Amravati',
    mr: 'अमरावती',
    talukas: buildTalukas([
      ['Amravati', 'अमरावती', [['Amravati', 'अमरावती'], ['Badnera', 'बडनेरा'], ['Nandgaon Peth', 'नांदगाव पेठ'], ['Walgaon', 'वळगाव'], ['Rahatgaon', 'रहाटगाव']]],
      ['Achalpur', 'अचलपूर', [['Achalpur', 'अचलपूर'], ['Paratwada', 'परतवाडा'], ['Pathrot', 'पथ्रोट'], ['Deogaon', 'देवगाव'], ['Sarmaspura', 'सरमसपुरा']]],
      ['Anjangaon Surji', 'अंजनगाव सुर्जी', [['Anjangaon Surji', 'अंजनगाव सुर्जी'], ['Kapustalni', 'कापूसतळणी'], ['Kumbhargaon', 'कुंभारगाव'], ['Sategaon', 'सातेगाव']]],
      ['Bhatkuli', 'भातकुली', [['Bhatkuli', 'भातकुली'], ['Kholapur', 'खोलापूर'], ['Purnanagar', 'पूर्णानगर'], ['Asra', 'आसरा']]],
      ['Chandur Bazar', 'चांदूर बाजार', [['Chandur Bazar', 'चांदूर बाजार'], ['Karajgaon', 'करजगाव'], ['Brahmawad', 'ब्रह्मवाड'], ['Sirajgaon Kasba', 'सिरजगाव कसबा']]],
      ['Chandur Railway', 'चांदूर रेल्वे', [['Chandur Railway', 'चांदूर रेल्वे'], ['Palaskhed', 'पळसखेड'], ['Sawalapur', 'सावळापूर'], ['Manjarkhed', 'मांजरखेड']]],
      ['Chikhaldara', 'चिखलदरा', [['Chikhaldara', 'चिखलदरा'], ['Semadoh', 'सेमाडोह'], ['Ghatang', 'घाटंग'], ['Churni', 'चुर्णी']]],
      ['Daryapur', 'दर्यापूर', [['Daryapur', 'दर्यापूर'], ['Yeoda', 'येवदा'], ['Khallar', 'खल्लार'], ['Kokarda', 'कोकरडा']]],
      ['Dhamangaon Railway', 'धामणगाव रेल्वे', [['Dhamangaon Railway', 'धामणगाव रेल्वे'], ['Talegaon Dashasar', 'तळेगाव दशासर'], ['Mangrul Dastagir', 'मंगरूळ दस्तगीर']]],
      ['Dharni', 'धारणी', [['Dharni', 'धारणी'], ['Bairagarh', 'बैरागड'], ['Harisal', 'हरिसाल'], ['Kalamkhar', 'कळमखार']]],
      ['Morshi', 'मोर्शी', [['Morshi', 'मोर्शी'], ['Rithpur', 'रिद्धपूर'], ['Ambada', 'अंबाडा'], ['Ner Pinglai', 'नेर पिंगळाई']]],
      ['Nandgaon Khandeshwar', 'नांदगाव खंडेश्वर', [['Nandgaon Khandeshwar', 'नांदगाव खंडेश्वर'], ['Loni', 'लोणी'], ['Mund Nishankrao', 'मुंड निशंकराव'], ['Papal', 'पापळ']]],
      ['Teosa', 'तिवसा', [['Teosa', 'तिवसा'], ['Mozari', 'मोझरी'], ['Kurha', 'कुऱ्हा'], ['Warha', 'वऱ्हा']]],
      ['Warud', 'वरुड', [['Warud', 'वरुड'], ['Shendurjana Ghat', 'शेंदुरजना घाट'], ['Benoda', 'बेनोडा'], ['Jarud', 'जरूड']]],
    ]),
  },
  {
    en: 'Beed',
    mr: 'बीड',
    talukas: buildTalukas([
      ['Beed', 'बीड', [['Beed', 'बीड'], ['Pimpalner', 'पिंपळनेर'], ['Limbaganesh', 'लिंबागणेश'], ['Chausala', 'चौसाळा'], ['Rajuri', 'राजुरी']]],
      ['Ambajogai', 'अंबाजोगाई', [['Ambajogai', 'अंबाजोगाई'], ['Bardapur', 'बर्दापूर'], ['Ghatnandur', 'घाटनांदूर'], ['Pattiwadgaon', 'पट्टीवडगाव']]],
      ['Ashti', 'आष्टी', [['Ashti', 'आष्टी'], ['Kada', 'कडा'], ['Dhamangaon', 'धामणगाव'], ['Deolali', 'देवळाली']]],
      ['Dharur', 'धारूर', [['Dharur', 'धारूर'], ['Mohkhed', 'मोहखेड'], ['Telgaon', 'तेलगाव'], ['Aswala', 'अस्वला']]],
      ['Georai', 'गेवराई', [['Georai', 'गेवराई'], ['Chaklamba', 'चकलांबा'], ['Umapur', 'उमापूर'], ['Talwada', 'तलवाडा']]],
      ['Kaij', 'केज', [['Kaij', 'केज'], ['Yusuf Wadgaon', 'युसूफ वडगाव'], ['Nandurghat', 'नांदूरघाट'], ['Holi', 'होळी']]],
      ['Majalgaon', 'माजलगाव', [['Majalgaon', 'माजलगाव'], ['Kittiadgaon', 'कित्ती आडगाव'], ['Nitrud', 'नित्रुड'], ['Dindrud', 'दिंद्रुड']]],
      ['Parli', 'परळी', [['Parli Vaijnath', 'परळी वैजनाथ'], ['Sirsal', 'सिरसाळा'], ['Dharmapuri', 'धर्मापुरी'], ['Pangri', 'पांगरी']]],
      ['Patoda', 'पाटोदा', [['Patoda', 'पाटोदा'], ['Amalner', 'अमळनेर'], ['Dasakhed', 'दासखेड'], ['Therla', 'थेरला']]],
      ['Shirur Kasar', 'शिरूर कासार', [['Shirur Kasar', 'शिरूर कासार'], ['Raimoha', 'रायमोहा'], ['Pimpalner', 'पिंपळनेर'], ['Khalapuri', 'खालापुरी']]],
      ['Wadwani', 'वडवणी', [['Wadwani', 'वडवणी'], ['Koudgaon', 'कौडगाव'], ['Chinchwan', 'चिंचवण'], ['Upali', 'उपळी']]],
    ]),
  },
  {
    en: 'Bhandara',
    mr: 'भंडारा',
    talukas: buildTalukas([
      ['Bhandara', 'भंडारा', [['Bhandara', 'भंडारा'], ['Kardha', 'कर्धा'], ['Pahela', 'पहेला'], ['Shahapur', 'शहापूर']]],
      ['Lakhandur', 'लाखंडूर', [['Lakhandur', 'लाखंडूर'], ['Dighori', 'दिघोरी'], ['Masal', 'मासळ'], ['Barwha', 'बारव्हा']]],
      ['Lakhani', 'लाखनी', [['Lakhani', 'लाखनी'], ['Pimpalgaon', 'पिंपळगाव'], ['Pohara', 'पोहरा'], ['Palasgaon', 'पळसगाव']]],
      ['Mohadi', 'मोहाडी', [['Mohadi', 'मोहाडी'], ['Kandri', 'कांद्री'], ['Warthi', 'वरठी'], ['Andhalgaon', 'आंधळगाव']]],
      ['Pauni', 'पवनी', [['Pauni', 'पवनी'], ['Adyal', 'अड्याळ'], ['Bhiwapur', 'भिवापूर'], ['Chichal', 'चिचाळ']]],
      ['Sakoli', 'साकोली', [['Sakoli', 'साकोली'], ['Sendurwafa', 'सेंदुरवाफा'], ['Sangadi', 'सांगडी'], ['Kumbhali', 'कुंभली']]],
      ['Tumsar', 'तुमसर', [['Tumsar', 'तुमसर'], ['Sihora', 'सिहोरा'], ['Dewhadi', 'देव्हाडी'], ['Gobarwahi', 'गोबरवाही']]],
    ]),
  },
  {
    en: 'Buldhana',
    mr: 'बुलढाणा',
    talukas: buildTalukas([
      ['Buldhana', 'बुलढाणा', [['Buldhana', 'बुलढाणा'], ['Dhad', 'धाड'], ['Raipur', 'रायपूर'], ['Mhasala', 'म्हसळा']]],
      ['Chikhli', 'चिखली', [['Chikhli', 'चिखली'], ['Amdapur', 'अमडापूर'], ['Undri', 'उंद्री'], ['Lavhala', 'लव्हाळा']]],
      ['Deulgaon Raja', 'देऊळगाव राजा', [['Deulgaon Raja', 'देऊळगाव राजा'], ['Deulgaon Mahi', 'देऊळगाव मही'], ['Andhera', 'अंधेरा'], ['Borgaon', 'बोरगाव']]],
      ['Jalgaon Jamod', 'जळगाव जामोद', [['Jalgaon Jamod', 'जळगाव जामोद'], ['Asalgaon', 'आसलगाव'], ['Sunegaon', 'सुनेगाव'], ['Pimpalgaon Kale', 'पिंपळगाव काळे']]],
      ['Khamgaon', 'खामगाव', [['Khamgaon', 'खामगाव'], ['Pimpalgaon Raja', 'पिंपळगाव राजा'], ['Sajanpuri', 'साजनपुरी'], ['Wadji', 'वडजी']]],
      ['Lonar', 'लोणार', [['Lonar', 'लोणार'], ['Bibi', 'बिबी'], ['Sultanpur', 'सुलतानपूर'], ['Anjani Khurd', 'अंजनी खुर्द']]],
      ['Malkapur', 'मलकापूर', [['Malkapur', 'मलकापूर'], ['Datala', 'दातळा'], ['Narkhed', 'नरखेड'], ['Dharangaon', 'धरणगाव']]],
      ['Mehkar', 'मेहकर', [['Mehkar', 'मेहकर'], ['Janephal', 'जानेफळ'], ['Dongaon', 'डोणगाव'], ['Deulgaon Mali', 'देऊळगाव माळी']]],
      ['Motala', 'मोताळा', [['Motala', 'मोताळा'], ['Borakhedi', 'बोराखेडी'], ['Dhamangaon Badhe', 'धामणगाव बढे'], ['Rohinkhed', 'रोहिणखेड']]],
      ['Nandura', 'नांदुरा', [['Nandura', 'नांदुरा'], ['Wadner Bholji', 'वडनेर भोलजी'], ['Nimgaon', 'निमगाव'], ['Chandur Biswa', 'चांदूर बिस्वा']]],
      ['Sangrampur', 'संग्रामपूर', [['Sangrampur', 'संग्रामपूर'], ['Sonala', 'सोनाळा'], ['Patulda', 'पातुर्डा'], ['Tunki', 'टुनकी']]],
      ['Shegaon', 'शेगाव', [['Shegaon', 'शेगाव'], ['Matargaon', 'माटरगाव'], ['Jalamb', 'जलंब'], ['Jawala', 'जवळा']]],
      ['Sindkhed Raja', 'सिंदखेड राजा', [['Sindkhed Raja', 'सिंदखेड राजा'], ['Dusarbid', 'दुसरबीड'], ['Kingaon Raja', 'किनगाव राजा'], ['Sakharkherda', 'साखरखेर्डा']]],
    ]),
  },
  {
    en: 'Chandrapur',
    mr: 'चंद्रपूर',
    talukas: buildTalukas([
      ['Chandrapur', 'चंद्रपूर', [['Chandrapur', 'चंद्रपूर'], ['Ghugus', 'घुग्गुस'], ['Durgapur', 'दुर्गापूर'], ['Padoli', 'पडोली']]],
      ['Ballarpur', 'बल्लारपूर', [['Ballarpur', 'बल्लारपूर'], ['Visapur', 'विसापूर'], ['Kothari', 'कोठारी'], ['Bamani', 'बामणी']]],
      ['Bhadravati', 'भद्रावती', [['Bhadravati', 'भद्रावती'], ['Majri', 'माजरी'], ['Chandan kheda', 'चंदनखेडा'], ['Ghonsa', 'घोन्सा']]],
      ['Brahmapuri', 'ब्रम्हपुरी', [['Brahmapuri', 'ब्रम्हपुरी'], ['Gangalwadi', 'गांगलवाडी'], ['Chaugan', 'चौगण'], ['Mendaki', 'मेंडकी']]],
      ['Chimur', 'चिमूर', [['Chimur', 'चिमूर'], ['Neri', 'नेरी'], ['Shankarpur', 'शंकरपूर'], ['Bhisi', 'भिसी']]],
      ['Gondpipri', 'गोंडपिपरी', [['Gondpipri', 'गोंडपिपरी'], ['Dhaba', 'धाबा'], ['Tohogaon', 'तोहोगाव'], ['Chak Pardi', 'चक पारडी']]],
      ['Jiwati', 'जिवती', [['Jiwati', 'जिवती'], ['Patan', 'पाटण'], ['Shengaon', 'शेनगाव']]],
      ['Korpana', 'कोरपना', [['Korpana', 'कोरपना'], ['Gadchandur', 'गडचांदूर'], ['Wansadi', 'वानसडी'], ['Nanda', 'नांदा']]],
      ['Mul', 'मूल', [['Mul', 'मूल'], ['Chichpalli', 'चिंचपल्ली'], ['Rajoli', 'राजोली'], ['Maroda', 'मारोडा']]],
      ['Nagbhid', 'नागभीड', [['Nagbhid', 'नागभीड'], ['Talodhi', 'तळोधी'], ['Nawargaon', 'नवरगाव'], ['Kanpa', 'कानपा']]],
      ['Pombhurna', 'पोंभुर्णा', [['Pombhurna', 'पोंभुर्णा'], ['Jam Tukum', 'जाम तुकूम'], ['Chintaldhaba', 'चिंतलधाबा']]],
      ['Rajura', 'राजुरा', [['Rajura', 'राजुरा'], ['Sashti', 'सास्ती'], ['Sondo', 'सोंडो'], ['Wihirgaon', 'विहीरगाव']]],
      ['Sawali', 'सावली', [['Sawali', 'सावली'], ['Vyahad', 'व्याहाड'], ['Pathri', 'पाथरी'], ['Chargaon', 'चारगाव']]],
      ['Sindewahi', 'सिंदेवाही', [['Sindewahi', 'सिंदेवाही'], ['Nawargaon', 'नवरगाव'], ['Lonwahi', 'लोनवाही'], ['Gunjewahi', 'गुंजेवाही']]],
      ['Warora', 'वरोरा', [['Warora', 'वरोरा'], ['Anandwan', 'आनंदवन'], ['Madheli', 'माढेळी'], ['Shegaon', 'शेगाव']]],
    ]),
  },
  {
    en: 'Chhatrapati Sambhajinagar',
    mr: 'छत्रपती संभाजीनगर',
    talukas: buildTalukas([
      ['Chhatrapati Sambhajinagar', 'छत्रपती संभाजीनगर', [['Chhatrapati Sambhajinagar', 'छत्रपती संभाजीनगर'], ['Waluj', 'वाळूज'], ['Chikalthana', 'चिकलठाणा'], ['Daulatabad', 'दौलताबाद'], ['Karmad', 'करमाड']]],
      ['Gangapur', 'गंगापूर', [['Gangapur', 'गंगापूर'], ['Lasur Station', 'लासूर स्टेशन'], ['Ranjangaon', 'रांजणगाव'], ['Shillegaon', 'शिल्लेगाव']]],
      ['Kannad', 'कन्नड', [['Kannad', 'कन्नड'], ['Pishor', 'पिशोर'], ['Chapaner', 'चापानेर'], ['Hatnoor', 'हतनूर']]],
      ['Khuldabad', 'खुलताबाद', [['Khuldabad', 'खुलताबाद'], ['Ellora', 'वेरूळ'], ['Bazar Sawangi', 'बाजार सावंगी'], ['Kagzipura', 'कागजीपुरा']]],
      ['Paithan', 'पैठण', [['Paithan', 'पैठण'], ['Pachod', 'पाचोड'], ['Bidkin', 'बिडकीन'], ['Adool', 'आडूळ'], ['Vihamandwa', 'विहामांडवा']]],
      ['Phulambri', 'फुलंब्री', [['Phulambri', 'फुलंब्री'], ['Wadod Bazar', 'वडोद बाजार'], ['Babargaon', 'बाबरगाव'], ['Alnad', 'आळंद']]],
      ['Sillod', 'सिल्लोड', [['Sillod', 'सिल्लोड'], ['Ajanta', 'अजिंठा'], ['Bharadi', 'भराडी'], ['Undangaon', 'उंडणगाव']]],
      ['Soegaon', 'सोयगाव', [['Soegaon', 'सोयगाव'], ['Fardapur', 'फर्दापूर'], ['Banoti', 'बनोटी'], ['Gondegaon', 'गोंदेगाव']]],
      ['Vaijapur', 'वैजापूर', [['Vaijapur', 'वैजापूर'], ['Lasur', 'लासूर'], ['Loni Khurd', 'लोणी खुर्द'], ['Shioor', 'शिऊर']]],
    ]),
  },
  {
    en: 'Dharashiv',
    mr: 'धाराशिव',
    talukas: buildTalukas([
      ['Dharashiv', 'धाराशिव', [['Dharashiv', 'धाराशिव'], ['Ter', 'तेर'], ['Dhoki', 'ढोकी'], ['Bembli', 'बेंबळी']]],
      ['Bhoom', 'भूम', [['Bhoom', 'भूम'], ['Eet', 'ईट'], ['Walwad', 'वालवड'], ['Pathrud', 'पाथरूड']]],
      ['Kallam', 'कळंब', [['Kallam', 'कळंब'], ['Shiradhon', 'शिराढोण'], ['Yermala', 'येरमाळा'], ['Mohan', 'मोह']]],
      ['Lohara', 'लोहारा', [['Lohara', 'लोहारा'], ['Makni', 'माकणी'], ['Sastur', 'सास्तूर'], ['Jevli', 'जेवळी']]],
      ['Omerga', 'उमरगा', [['Omerga', 'उमरगा'], ['Murum', 'मुरुम'], ['Dalimb', 'दाळिंब'], ['Yenegur', 'येणेगूर']]],
      ['Paranda', 'परंडा', [['Paranda', 'परंडा'], ['Sonari', 'सोनारी'], ['Anala', 'आनाळा'], ['Khasgaon', 'खासगाव']]],
      ['Tuljapur', 'तुळजापूर', [['Tuljapur', 'तुळजापूर'], ['Naldurg', 'नळदुर्ग'], ['Andur', 'अणदूर'], ['Salgara', 'सलगरा']]],
      ['Washi', 'वाशी', [['Washi', 'वाशी'], ['Pargaon', 'पारगाव'], ['Terkheda', 'तेरखेडा'], ['Sarola', 'सारोळा']]],
    ]),
  },
  {
    en: 'Dhule',
    mr: 'धुळे',
    talukas: buildTalukas([
      ['Dhule', 'धुळे', [['Dhule', 'धुळे'], ['Songir', 'सोनगीर'], ['Kusumba', 'कुसुंबा'], ['Fagne', 'फागणे'], ['Arvi', 'आर्वी']]],
      ['Sakri', 'साक्री', [['Sakri', 'साक्री'], ['Pimpalner', 'पिंपळनेर'], ['Nizampur', 'निजामपूर'], ['Dahiwel', 'दहिवेल'], ['Kasare', 'कासारे']]],
      ['Shirpur', 'शिरपूर', [['Shirpur', 'शिरपूर'], ['Thalner', 'थाळनेर'], ['Boradi', 'बोराडी'], ['Sangvi', 'सांगवी'], ['Holnanthe', 'होळनांथे']]],
      ['Sindkheda', 'सिंदखेडा', [['Sindkheda', 'सिंदखेडा'], ['Dondaicha', 'दोंडाईचा'], ['Nardana', 'नरडाणा'], ['Chimthane', 'चिमठाणे']]],
    ]),
  },
  {
    en: 'Gadchiroli',
    mr: 'गडचिरोली',
    talukas: buildTalukas([
      ['Gadchiroli', 'गडचिरोली', [['Gadchiroli', 'गडचिरोली'], ['Porla', 'पोर्ला'], ['Murdoli', 'मुरडोली'], ['Ranbhumi', 'राणभूमी']]],
      ['Aheri', 'अहेरी', [['Aheri', 'अहेरी'], ['Allapalli', 'अल्लापल्ली'], ['Dechali', 'देचली'], ['Kamlapur', 'कमलापूर']]],
      ['Armori', 'आरमोरी', [['Armori', 'आरमोरी'], ['Vairagad', 'वैरागड'], ['Deulgaon', 'देऊळगाव'], ['Thanegaon', 'ठाणेगाव']]],
      ['Bhamragad', 'भामरागड', [['Bhamragad', 'भामरागड'], ['Hemalkasa', 'हेमलकसा'], ['Laheri', 'लाहेरी']]],
      ['Chamorshi', 'चामोर्शी', [['Chamorshi', 'चामोर्शी'], ['Ashti', 'आष्टी'], ['Ghot', 'घोट'], ['Kunghada', 'कुंघाडा']]],
      ['Desaiganj-Wadsa', 'देसाईगंज-वडसा', [['Desaiganj', 'देसाईगंज'], ['Koregaon', 'कोरेगाव'], ['Kondhala', 'कोंढाळा']]],
      ['Dhanora', 'धानोरा', [['Dhanora', 'धानोरा'], ['Murumgaon', 'मुरुमगाव'], ['Pendhri', 'पेंढरी'], ['Chatgaon', 'चातगाव']]],
      ['Etapalli', 'एटापल्ली', [['Etapalli', 'एटापल्ली'], ['Kasansur', 'कसनसूर'], ['Gatta', 'गट्टा']]],
      ['Korchi', 'कोरची', [['Korchi', 'कोरची'], ['Kotgul', 'कोटगुल'], ['Beldongri', 'बेलडोंगरी']]],
      ['Kurkheda', 'कुरखेडा', [['Kurkheda', 'कुरखेडा'], ['Purada', 'पुराडा'], ['Malewada', 'मालेवाडा']]],
      ['Mulchera', 'मुलचेरा', [['Mulchera', 'मुलचेरा'], ['Gomti', 'गोमती'], ['Kopalli', 'कोपल्ली']]],
      ['Sironcha', 'सिरोंचा', [['Sironcha', 'सिरोंचा'], ['Asaralli', 'आसरअल्ली'], ['Ankisa', 'अंकिसा']]],
    ]),
  },
  {
    en: 'Gondia',
    mr: 'गोंदिया',
    talukas: buildTalukas([
      ['Gondia', 'गोंदिया', [['Gondia', 'गोंदिया'], ['Kudwa', 'कुडवा'], ['Dasgaon', 'दासगाव'], ['Khamari', 'खमारी']]],
      ['Amgaon', 'आमगाव', [['Amgaon', 'आमगाव'], ['Padampur', 'पदमपूर'], ['Banathar', 'बनथर']]],
      ['Arjuni Morgaon', 'अर्जुनी मोरगाव', [['Arjuni Morgaon', 'अर्जुनी मोरगाव'], ['Navegaon Bandh', 'नवेगाव बांध'], ['Keshori', 'केशोरी']]],
      ['Deori', 'देवरी', [['Deori', 'देवरी'], ['Chichgad', 'चिचगड'], ['Purgaon', 'पुरगाव']]],
      ['Goregaon', 'गोरेगाव', [['Goregaon', 'गोरेगाव'], ['Kurhadi', 'कुऱ्हाडी'], ['Mundipar', 'मुंडीपार']]],
      ['Sadak-Arjuni', 'सडक-अर्जुनी', [['Sadak Arjuni', 'सडक अर्जुनी'], ['Saundad', 'सौंदड'], ['Duggipar', 'डुग्गीपार']]],
      ['Salekasa', 'सालेकसा', [['Salekasa', 'सालेकसा'], ['Bijepar', 'बिजेपार'], ['Darekasa', 'दरेकसा']]],
      ['Tirora', 'तिरोडा', [['Tirora', 'तिरोडा'], ['Kachewani', 'कचेवाणी'], ['Bhiwapur', 'भिवापूर']]],
    ]),
  },
  {
    en: 'Hingoli',
    mr: 'हिंगोली',
    talukas: buildTalukas([
      ['Hingoli', 'हिंगोली', [['Hingoli', 'हिंगोली'], ['Narsi Namdev', 'नरसी नामदेव'], ['Bhandegaon', 'भांडेगाव'], ['Sirsam', 'सिरसम']]],
      ['Aundha Nagnath', 'औंढा नागनाथ', [['Aundha Nagnath', 'औंढा नागनाथ'], ['Siddheshwar', 'सिद्धेश्वर'], ['Jawala Bazar', 'जवळा बाजार']]],
      ['Basmath', 'वसमत', [['Basmath', 'वसमत'], ['Kurunda', 'कुरुंदा'], ['Hayatnagar', 'हयातनगर'], ['Girgaon', 'गिरगाव']]],
      ['Kalamnuri', 'कळमनुरी', [['Kalamnuri', 'कळमनुरी'], ['Akhada Balapur', 'आखाडा बाळापूर'], ['Dongarkada', 'डोंगरकडा']]],
      ['Sengaon', 'सेनगाव', [['Sengaon', 'सेनगाव'], ['Goregaon', 'गोरेगाव'], ['Pankanergaon', 'पानकनेरगाव']]],
    ]),
  },
  {
    en: 'Jalgaon',
    mr: 'जळगाव',
    talukas: buildTalukas([
      ['Jalgaon', 'जळगाव', [['Jalgaon', 'जळगाव'], ['Nashirabad', 'नशिराबाद'], ['Asoda', 'आसोदा'], ['Mhasawad', 'म्हसावद']]],
      ['Amalner', 'अमळनेर', [['Amalner', 'अमळनेर'], ['Marwad', 'मारवड'], ['Bharwas', 'भरवस'], ['Patonda', 'पातोंडा']]],
      ['Bhadgaon', 'भडगाव', [['Bhadgaon', 'भडगाव'], ['Gondgaon', 'गोंडगाव'], ['Kajgaon', 'कजगाव'], ['Pimpalgaon', 'पिंपळगाव']]],
      ['Bhusawal', 'भुसावळ', [['Bhusawal', 'भुसावळ'], ['Varangaon', 'वरणगाव'], ['Deepnagar', 'दीपनगर'], ['Kandari', 'कंडारी']]],
      ['Bodwad', 'बोदवड', [['Bodwad', 'बोदवड'], ['Nadgaon', 'नाडगाव'], ['Yengaon', 'येनगाव']]],
      ['Chalisgaon', 'चाळीसगाव', [['Chalisgaon', 'चाळीसगाव'], ['Mehunbare', 'मेहुणबारे'], ['Patnadevi', 'पाटणादेवी'], ['Bahal', 'बहाळ']]],
      ['Chopda', 'चोपडा', [['Chopda', 'चोपडा'], ['Adavad', 'अडावद'], ['Lasur', 'लासूर'], ['Dhanora', 'धानोरा']]],
      ['Dharangaon', 'धरणगाव', [['Dharangaon', 'धरणगाव'], ['Paldhi', 'पाळधी'], ['Sonwad', 'सोनवड']]],
      ['Erandol', 'एरंडोल', [['Erandol', 'एरंडोल'], ['Kasoda', 'कासोदा'], ['Utran', 'उत्राण']]],
      ['Jamner', 'जामनेर', [['Jamner', 'जामनेर'], ['Pahur', 'पहूर'], ['Shendurni', 'शेंदुर्णी'], ['Neri', 'नेरी'], ['Fattepur', 'फत्तेपूर']]],
      ['Muktainagar', 'मुक्ताईनगर', [['Muktainagar', 'मुक्ताईनगर'], ['Kurha', 'कुऱ्हा'], ['Changdev', 'चांगदेव'], ['Anturli', 'अंतूर्ली']]],
      ['Pachora', 'पाचोरा', [['Pachora', 'पाचोरा'], ['Lohara', 'लोहारा'], ['Pimpalgaon Hare', 'पिंपळगाव हरे'], ['Nandra', 'नांद्रा']]],
      ['Parola', 'पारोळा', [['Parola', 'पारोळा'], ['Bahadarpur', 'बहादरपूर'], ['Tamaswadi', 'तामसवाडी']]],
      ['Raver', 'रावेर', [['Raver', 'रावेर'], ['Savda', 'सावदा'], ['Khiroda', 'खिरोदा'], ['Ainpur', 'ऐनपूर']]],
      ['Yawal', 'यावल', [['Yawal', 'यावल'], ['Faizpur', 'फैजपूर'], ['Bhalod', 'भालोद'], ['Kingaon', 'किनगाव']]],
    ]),
  },
  {
    en: 'Jalna',
    mr: 'जालना',
    talukas: buildTalukas([
      ['Jalna', 'जालना', [['Jalna', 'जालना'], ['Nagewadi', 'नागेवाडी'], ['Ramnagar', 'रामनगर'], ['Ner', 'नेर']]],
      ['Ambad', 'अंबड', [['Ambad', 'अंबड'], ['Wadigodri', 'वडीगोद्री'], ['Gondhi', 'गोंदी'], ['Shahagad', 'शहागड']]],
      ['Badnapur', 'बदनापूर', [['Badnapur', 'बदनापूर'], ['Shelgaon', 'शेलगाव'], ['Dabhadi', 'दाभाडी']]],
      ['Bhokardan', 'भोकरदन', [['Bhokardan', 'भोकरदन'], ['Hasnabad', 'हसनाबाद'], ['Rajur', 'राजूर'], ['Paradh', 'पारध']]],
      ['Ghansawangi', 'घनसावंगी', [['Ghansawangi', 'घनसावंगी'], ['Kumbhar Pimpalgaon', 'कुंभार पिंपळगाव'], ['Ranjani', 'रांजणी'], ['Tirthpuri', 'तीर्थपुरी']]],
      ['Jafrabad', 'जाफराबाद', [['Jafrabad', 'जाफराबाद'], ['Tembhurni', 'टेंभुर्णी'], ['Mahora', 'माहोरा']]],
      ['Mantha', 'मंठा', [['Mantha', 'मंठा'], ['Talni', 'तळणी'], ['Deogaon', 'देवगाव']]],
      ['Partur', 'परतूर', [['Partur', 'परतूर'], ['Ashti', 'आष्टी'], ['Satona', 'सातोना']]],
    ]),
  },
  {
    en: 'Kolhapur',
    mr: 'कोल्हापूर',
    talukas: buildTalukas([
      ['Karveer', 'करवीर', [['Kolhapur', 'कोल्हापूर'], ['Shiroli', 'शिरोली'], ['Uchgaon', 'उचगाव'], ['Kalamba', 'कळंबा'], ['Kuditre', 'कुडीत्रे']]],
      ['Ajra', 'आजरा', [['Ajra', 'आजरा'], ['Uttur', 'उत्तूर'], ['Gavase', 'गवसे'], ['Watangi', 'वाटंगी']]],
      ['Bhudargad', 'भुदरगड', [['Gargoti', 'गारगोटी'], ['Kadgaon', 'कडगाव'], ['Pinpalgaon', 'पिंपळगाव'], ['Patgaon', 'पाटगाव']]],
      ['Chandgad', 'चंदगड', [['Chandgad', 'चंदगड'], ['Halkarni', 'हलकर्णी'], ['Nesari', 'नेसरी'], ['Kowad', 'कोवाड']]],
      ['Gadhinglaj', 'गडहिंग्लज', [['Gadhinglaj', 'गडहिंग्लज'], ['Nool', 'नूल'], ['Kadgaon', 'कडगाव'], ['Halkarni', 'हलकर्णी']]],
      ['Gaganbawada', 'गगनबावडा', [['Gaganbawada', 'गगनबावडा'], ['Asalaj', 'असळज'], ['Tisangi', 'तिसंगी']]],
      ['Hatkanangale', 'हातकणंगले', [['Ichalkaranji', 'इचलकरंजी'], ['Hatkanangale', 'हातकणंगले'], ['Rukadi', 'रुकडी'], ['Peth Vadgaon', 'पेठ वडगाव'], ['Talsande', 'तळसंदे']]],
      ['Kagal', 'कागल', [['Kagal', 'कागल'], ['Murgud', 'मुरगूड'], ['Kapshi', 'कापशी'], ['Sangaon', 'सांगव']]],
      ['Panhala', 'पन्हाळा', [['Panhala', 'पन्हाळा'], ['Kodoli', 'कोडोली'], ['Kale', 'कळे'], ['Warananagar', 'वारणानगर']]],
      ['Radhanagari', 'राधानगरी', [['Radhanagari', 'राधानगरी'], ['Saravade', 'सरवडे'], ['Kasaba Tarale', 'कसबा तारळे'], ['Rashiwade', 'राशीवडे']]],
      ['Shahuwadi', 'शाहुवाडी', [['Malkapur', 'मलकापूर'], ['Bambawade', 'बांबवडे'], ['Sarud', 'सरूड'], ['Amba', 'आंबा']]],
      ['Shirol', 'शिरोळ', [['Shirol', 'शिरोळ'], ['Jaysingpur', 'जयसिंगपूर'], ['Kurundwad', 'कुरुंदवाड'], ['Narsobawadi', 'नरसोबाची वाडी'], ['Nandani', 'नांदणी']]],
    ]),
  },
  {
    en: 'Latur',
    mr: 'लातूर',
    talukas: buildTalukas([
      ['Latur', 'लातूर', [['Latur', 'लातूर'], ['Babhulgaon', 'बाभूळगाव'], ['Murud', 'मुरुड'], ['Harangul', 'हरंगुळ']]],
      ['Ahmadpur', 'अहमदपूर', [['Ahmadpur', 'अहमदपूर'], ['Kingaon', 'किनगाव'], ['Shirur Tajband', 'शिरूर ताजबंद']]],
      ['Ausa', 'औसा', [['Ausa', 'औसा'], ['Killari', 'किल्लारी'], ['Lamjana', 'लामजना'], ['Belkund', 'बेलकुंड']]],
      ['Chakur', 'चाकूर', [['Chakur', 'चाकूर'], ['Nalegaon', 'नळेगाव'], ['Wadwal Nagnath', 'वडवळ नागनाथ']]],
      ['Deoni', 'देवणी', [['Deoni', 'देवणी'], ['Walandi', 'वलंदी'], ['Borol', 'बोरोळ']]],
      ['Jalkot', 'जळकोट', [['Jalkot', 'जळकोट'], ['Ghogargaon', 'घोगरगाव']]],
      ['Nilanga', 'निलंगा', [['Nilanga', 'निलंगा'], ['Kasar Shirsi', 'कासार शिरसी'], ['Aurad Shahajani', 'औरद शहाजानी'], ['Ambulga', 'अंबुलगा']]],
      ['Renapur', 'रेणापूर', [['Renapur', 'रेणापूर'], ['Pangaon', 'पानगाव'], ['Khadgaon', 'खडगाव']]],
      ['Shirur Anantpal', 'शिरूर अनंतपाळ', [['Shirur Anantpal', 'शिरूर अनंतपाळ'], ['Sakol', 'साकोळ'], ['Hisamabad', 'हिसामाबाद']]],
      ['Udgir', 'उदगीर', [['Udgir', 'उदगीर'], ['Devarjan', 'देवर्जन'], ['Nalgir', 'नलगीर'], ['Wadhona', 'वधोणा']]],
    ]),
  },
  {
    en: 'Mumbai City',
    mr: 'मुंबई शहर',
    talukas: buildTalukas([
      ['Mumbai City', 'मुंबई शहर', [['Colaba', 'कुलाबा'], ['Byculla', 'भायखळा'], ['Dadar', 'दादर'], ['Worli', 'वरळी'], ['Matunga', 'माटुंगा'], ['Sion', 'शीव'], ['Parel', 'परळ']]],
    ]),
  },
  {
    en: 'Mumbai Suburban',
    mr: 'मुंबई उपनगर',
    talukas: buildTalukas([
      ['Andheri', 'अंधेरी', [['Andheri', 'अंधेरी'], ['Bandra', 'वांद्रे'], ['Juhu', 'जुहू'], ['Versova', 'वर्सोवा'], ['Vile Parle', 'विलेपार्ले'], ['Goregaon', 'गोरेगाव']]],
      ['Borivali', 'बोरिवली', [['Borivali', 'बोरिवली'], ['Kandivali', 'कांदिवली'], ['Malad', 'मालाड'], ['Dahisar', 'दहिसर'], ['Gorai', 'गोराई']]],
      ['Kurla', 'कुर्ला', [['Kurla', 'कुर्ला'], ['Chembur', 'चेंबूर'], ['Ghatkopar', 'घाटकोपर'], ['Powai', 'पवई'], ['Mulund', 'मुलुंड'], ['Bhandup', 'भांडुप']]],
    ]),
  },
  {
    en: 'Nagpur',
    mr: 'नागपूर',
    talukas: buildTalukas([
      ['Nagpur Urban', 'नागपूर शहर', [['Nagpur', 'नागपूर'], ['Dharampeth', 'धरमपेठ'], ['Sitabuldi', 'सीताबर्डी'], ['Manewada', 'मानेवाडा']]],
      ['Nagpur Rural', 'नागपूर ग्रामीण', [['Wadi', 'वाडी'], ['Koradi', 'कोराडी'], ['Besaa', 'बेसा'], ['Pipla', 'पिपळा']]],
      ['Bhiwapur', 'भिवापूर', [['Bhiwapur', 'भिवापूर'], ['Nand', 'नांद'], ['Jawli', 'जावळी']]],
      ['Hingna', 'हिंगणा', [['Hingna', 'हिंगणा'], ['Wanadongri', 'वाणाडोंगरी'], ['Butibori', 'बुटीबोरी'], ['Takalghat', 'टाकळघाट']]],
      ['Kalmeshwar', 'कळमेश्वर', [['Kalmeshwar', 'कळमेश्वर'], ['Dhapewada', 'धापेवाडा'], ['Mohapa', 'मोहपा'], ['Sawangi', 'सावंगी']]],
      ['Kamptee', 'कामठी', [['Kamptee', 'कामठी'], ['Kanhan', 'कन्हान'], ['Yerkheda', 'येरखेडा'], ['Ranala', 'रानाळा']]],
      ['Katol', 'काटोल', [['Katol', 'काटोल'], ['Kondhali', 'कोंढाळी'], ['Ridhora', 'रिधोरा']]],
      ['Kuhi', 'कुही', [['Kuhi', 'कुही'], ['Mandhal', 'मांढळ'], ['Weltur', 'वेलतूर']]],
      ['Mauda', 'मौदा', [['Mauda', 'मौदा'], ['Kodamendhi', 'कोदामेंढी'], ['Nimkheda', 'निमखेडा']]],
      ['Narkhed', 'नरखेड', [['Narkhed', 'नरखेड'], ['Jalalkheda', 'जलालखेडा'], ['Mowad', 'मोवाड']]],
      ['Parseoni', 'पारशिवनी', [['Parseoni', 'पारशिवनी'], ['Kandri', 'कांद्री'], ['Nanda', 'नांदा']]],
      ['Ramtek', 'रामटेक', [['Ramtek', 'रामटेक'], ['Deolapar', 'देवलापार'], ['Mansar', 'मनसर'], ['Nagardhan', 'नगरधन']]],
      ['Savner', 'सावनेर', [['Savner', 'सावनेर'], ['Khapa', 'खापा'], ['Patansaongi', 'पाटणसावंगी'], ['Dahegaon', 'दहेगाव']]],
      ['Umred', 'उमरेड', [['Umred', 'उमरेड'], ['Bela', 'बेला'], ['Makardhokda', 'मकरधोकडा']]],
    ]),
  },
  {
    en: 'Nanded',
    mr: 'नांदेड',
    talukas: buildTalukas([
      ['Nanded', 'नांदेड', [['Nanded', 'नांदेड'], ['Vazirabad', 'वजिराबाद'], ['Vishnupuri', 'विष्णुपुरी'], ['Limbgaon', 'लिंबगाव']]],
      ['Ardhapur', 'अर्धापूर', [['Ardhapur', 'अर्धापूर'], ['Malegaon', 'मालेगाव'], ['Kamtha', 'कामठा']]],
      ['Bhokar', 'भोकर', [['Bhokar', 'भोकर'], ['Kini', 'किनी'], ['Matul', 'मातूळ']]],
      ['Biloli', 'बिलोली', [['Biloli', 'बिलोली'], ['Kundalwadi', 'कुंडलवाडी'], ['Sagroli', 'सगरोळी']]],
      ['Deglur', 'देगलूर', [['Deglur', 'देगलूर'], ['Hanegaon', 'हाणेगाव'], ['Shahapur', 'शहापूर']]],
      ['Dharmabad', 'धर्माबाद', [['Dharmabad', 'धर्माबाद'], ['Karkheli', 'करखेली'], ['Babhali', 'बाभळी']]],
      ['Hadgaon', 'हदगाव', [['Hadgaon', 'हदगाव'], ['Tamsa', 'तामसा'], ['Manatha', 'मनाठा']]],
      ['Himayatnagar', 'हिमायतनगर', [['Himayatnagar', 'हिमायतनगर'], ['Sarasam', 'सरसम']]],
      ['Kandhar', 'कंधार', [['Kandhar', 'कंधार'], ['Kurula', 'कुरुळा'], ['Bahadurpura', 'बहादूरपुरा']]],
      ['Kinwat', 'किनवट', [['Kinwat', 'किनवट'], ['Islapur', 'इस्लापूर'], ['Bodhadi', 'बोधडी']]],
      ['Loha', 'लोहा', [['Loha', 'लोहा'], ['Malakoli', 'माळाकोळी'], ['Sonkhed', 'सोनखेड']]],
      ['Mahur', 'माहूर', [['Mahur', 'माहूर'], ['Wai Bazar', 'वाई बाजार'], ['Sindkhed', 'सिंदखेड']]],
      ['Mudkhed', 'मुदखेड', [['Mudkhed', 'मुदखेड'], ['Barad', 'बारड'], ['Mugat', 'मुगट']]],
      ['Mukhed', 'मुखेड', [['Mukhed', 'मुखेड'], ['Jamb', 'जांब'], ['Barhali', 'बऱ्हाळी']]],
      ['Naigaon', 'नायगाव', [['Naigaon', 'नायगाव'], ['Narsi', 'नरसी'], ['Kuntur', 'कुंटूर']]],
      ['Umri', 'उमरी', [['Umri', 'उमरी'], ['Gortha', 'गोरठा'], ['Sindgi', 'सिंदगी']]],
    ]),
  },
  {
    en: 'Nandurbar',
    mr: 'नंदुरबार',
    talukas: buildTalukas([
      ['Nandurbar', 'नंदुरबार', [['Nandurbar', 'नंदुरबार'], ['Ranala', 'रानाळा'], ['Koparli', 'कोपर्ली']]],
      ['Akkalkuwa', 'अक्कलकुवा', [['Akkalkuwa', 'अक्कलकुवा'], ['Molgi', 'मोलगी'], ['Khapar', 'खापर']]],
      ['Akrani-Dhadgaon', 'अक्राणी-धडगाव', [['Dhadgaon', 'धडगाव'], ['Toranmal', 'तोरणमाळ'], ['Mandvi', 'मांडवी']]],
      ['Navapur', 'नवापूर', [['Navapur', 'नवापूर'], ['Chinchpada', 'चिंचपाडा'], ['Visarwadi', 'विसरवाडी']]],
      ['Shahada', 'शहादा', [['Shahada', 'शहादा'], ['Prakasha', 'प्रकाशा'], ['Sarangkheda', 'सारंगखेडा'], ['Mhasavad', 'म्हसावद']]],
      ['Taloda', 'तळोदा', [['Taloda', 'तळोदा'], ['Somawal', 'सोमावळ'], ['Borphad', 'बोरफाड']]],
    ]),
  },
  {
    en: 'Nashik',
    mr: 'नाशिक',
    talukas: buildTalukas([
      ['Nashik', 'नाशिक', [['Nashik', 'नाशिक'], ['Deolali', 'देवळाली'], ['Bhagur', 'भगूर'], ['Mhasrul', 'म्हसरूळ'], ['Panchavati', 'पंचवटी']]],
      ['Baglan-Satana', 'बागलाण-सटाणा', [['Satana', 'सटाणा'], ['Taharabad', 'ताहराबाद'], ['Nampur', 'नामपूर'], ['Mulher', 'मुल्हेर']]],
      ['Chandwad', 'चांदवड', [['Chandwad', 'चांदवड'], ['Wadner Bhairav', 'वडनेर भैरव'], ['Vadali Bhoi', 'वडाळी भोई']]],
      ['Deola', 'देवळा', [['Deola', 'देवळा'], ['Umrane', 'उमराणे'], ['Lohoner', 'लोहोणेर']]],
      ['Dindori', 'दिंडोरी', [['Dindori', 'दिंडोरी'], ['Vani', 'वणी'], ['Khedgaon', 'खेडगाव'], ['Janori', 'जानोरी']]],
      ['Igatpuri', 'इगतपुरी', [['Igatpuri', 'इगतपुरी'], ['Ghoti', 'घोटी'], ['Kasara', 'कसारा'], ['Taked', 'ताकेद']]],
      ['Kalwan', 'कळवण', [['Kalwan', 'कळवण'], ['Abhona', 'अभोणा'], ['Saptashringi Gad', 'सप्तशृंगी गड']]],
      ['Malegaon', 'मालेगाव', [['Malegaon', 'मालेगाव'], ['Dabhadi', 'दाभाडी'], ['Zodge', 'झोडगे'], ['Ravalgaon', 'रावळगाव']]],
      ['Nandgaon', 'नांदगाव', [['Nandgaon', 'नांदगाव'], ['Manmad', 'मनमाड'], ['Bolthan', 'बोलठाण'], ['Naydongri', 'नायडोंगरी']]],
      ['Niphad', 'निफाड', [['Niphad', 'निफाड'], ['Ozar', 'ओझर'], ['Pimpalgaon Baswant', 'पिंपळगाव बसवंत'], ['Lasalgaon', 'लासलगाव'], ['Saikheda', 'सायखेडा']]],
      ['Peth', 'पेठ', [['Peth', 'पेठ'], ['Karanjali', 'करंजाळी'], ['Jogmodi', 'जोगमोडी']]],
      ['Sinnar', 'सिन्नर', [['Sinnar', 'सिन्नर'], ['Musalgaon', 'मुसळगाव'], ['Wavi', 'वावी'], ['Pangri', 'पांगरी']]],
      ['Surgana', 'सुरगाणा', [['Surgana', 'सुरगाणा'], ['Borgaon', 'बोरगाव'], ['Umbarthan', 'उंबरठाण']]],
      ['Trimbakeshwar', 'त्र्यंबकेश्वर', [['Trimbakeshwar', 'त्र्यंबकेश्वर'], ['Anjaneri', 'अंजनेरी'], ['Harsul', 'हरसूल']]],
      ['Yeola', 'येवला', [['Yeola', 'येवला'], ['Andarsul', 'अंदरसूल'], ['Nagarsul', 'नगरसूल'], ['Babhulgaon', 'बाभूळगाव']]],
    ]),
  },
  {
    en: 'Palghar',
    mr: 'पालघर',
    talukas: buildTalukas([
      ['Palghar', 'पालघर', [['Palghar', 'पालघर'], ['Boisar', 'बोईसर'], ['Kelwa', 'केळवा'], ['Safale', 'सफाळे'], ['Manor', 'मनोर']]],
      ['Dahanu', 'डहाणू', [['Dahanu', 'डहाणू'], ['Bordi', 'बोर्डी'], ['Vangaon', 'वाणगाव'], ['Kasa', 'कासा']]],
      ['Jawhar', 'जव्हार', [['Jawhar', 'जव्हार'], ['Sakharshet', 'साखरशेत'], ['Nandgaon', 'नांदगाव']]],
      ['Mokhada', 'मोखाडा', [['Mokhada', 'मोखाडा'], ['Khodala', 'खोडाळा'], ['Suryamal', 'सूर्यमाळ']]],
      ['Talasari', 'तलासरी', [['Talasari', 'तलासरी'], ['Zai', 'झई'], ['Udhawa', 'उधवा']]],
      ['Vada', 'वाडा', [['Vada', 'वाडा'], ['Kudus', 'कुडूस'], ['Khanivali', 'खानीवली']]],
      ['Vasai', 'वसई', [['Vasai', 'वसई'], ['Virar', 'विरार'], ['Nallasopara', 'नालासोपारा'], ['Agashi', 'आगाशी'], ['Nirmal', 'निर्मळ']]],
      ['Vikramgad', 'विक्रमगड', [['Vikramgad', 'विक्रमगड'], ['Sakhare', 'साखरे'], ['Talwada', 'तलवाडा']]],
    ]),
  },
  {
    en: 'Parbhani',
    mr: 'परभणी',
    talukas: buildTalukas([
      ['Parbhani', 'परभणी', [['Parbhani', 'परभणी'], ['Pedgaon', 'पेडगाव'], ['Zari', 'झरी'], ['Singnapur', 'सिंगणापूर']]],
      ['Gangakhed', 'गंगाखेड', [['Gangakhed', 'गंगाखेड'], ['Rani Sawargaon', 'राणी सावरगाव'], ['Mahatpuri', 'महातपुरी']]],
      ['Jintur', 'जिंतूर', [['Jintur', 'जिंतूर'], ['Bori', 'बोरी'], ['Charthana', 'चारठाणा'], ['Yeldari', 'येलदरी']]],
      ['Manwath', 'मानवत', [['Manwath', 'मानवत'], ['Kola', 'कोळा'], ['Ramet', 'रामेट']]],
      ['Palam', 'पालम', [['Palam', 'पालम'], ['Chaatori', 'चाटोरी'], ['Banwas', 'बनवस']]],
      ['Pathri', 'पाथरी', [['Pathri', 'पाथरी'], ['Babultara', 'बाभूळतारा'], ['Hadgaon', 'हदगाव']]],
      ['Purna', 'पूर्णा', [['Purna', 'पूर्णा'], ['Chudawa', 'चुडावा'], ['Tadkalas', 'ताडकळस']]],
      ['Sailu', 'सेलू', [['Sailu', 'सेलू'], ['Walur', 'वालूर'], ['Deogaon', 'देवगाव']]],
      ['Sonpeth', 'सोनपेठ', [['Sonpeth', 'सोनपेठ'], ['Vighnahar', 'विघ्नहर'], ['Dighol', 'दिघोळ']]],
    ]),
  },
  {
    en: 'Pune',
    mr: 'पुणे',
    talukas: buildTalukas([
      ['Pune City', 'पुणे शहर', [['Pune', 'पुणे'], ['Kothrud', 'कोथरूड'], ['Shivajinagar', 'शिवाजीनगर'], ['Aundh', 'औंध'], ['Baner', 'बाणेर'], ['Hadapsar', 'हडपसर'], ['Katraj', 'कात्रज']]],
      ['Ambegaon', 'आंबेगाव', [['Manchar', 'मंचर'], ['Ghodegaon', 'घोडेगाव'], ['Bhimashankar', 'भीमाशंकर'], ['Pargaon', 'पारगाव'], ['Awasari', 'अवसरी']]],
      ['Baramati', 'बारामती', [['Baramati', 'बारामती'], ['Malegaon', 'मालेगाव'], ['Morgaon', 'मोरगाव'], ['Supe', 'सुपे'], ['Someshwarnagar', 'सोमेश्वरनगर']]],
      ['Bhor', 'भोर', [['Bhor', 'भोर'], ['Kikvi', 'किकवी'], ['Nasrapur', 'नसरापूर'], ['Bhatghar', 'भाटघर']]],
      ['Daund', 'दौंड', [['Daund', 'दौंड'], ['Kedgaon', 'केडगाव'], ['Yavat', 'यवत'], ['Patas', 'पाटस'], ['Varvand', 'वरवंड']]],
      ['Haveli', 'हवेली', [['Wagholi', 'वाघोली'], ['Loni Kalbhor', 'लोणी काळभोर'], ['Khadakwasla', 'खडकवासला'], ['Uruli Kanchan', 'उरुळी कांचन'], ['Theur', 'थेऊर']]],
      ['Indapur', 'इंदापूर', [['Indapur', 'इंदापूर'], ['Bhigwan', 'भिगवण'], ['Nimgaon Ketki', 'निमगाव केतकी'], ['Bawada', 'बावडा'], ['Walchandnagar', 'वालचंदनगर']]],
      ['Junnar', 'जुन्नर', [['Junnar', 'जुन्नर'], ['Narayangaon', 'नारायणगाव'], ['Alephata', 'आळेफाटा'], ['Otur', 'ओतूर'], ['Lenyadri', 'लेण्याद्री']]],
      ['Khed', 'खेड', [['Rajgurunagar', 'राजगुरुनगर'], ['Chakan', 'चाकण'], ['Alandi', 'आळंदी'], ['Pabal', 'पाबळ'], ['Wada', 'वाडा']]],
      ['Maval', 'मावळ', [['Vadgaon Maval', 'वडगाव मावळ'], ['Talegaon Dabhade', 'तळेगाव दाभाडे'], ['Lonavala', 'लोणावळा'], ['Kamshet', 'कामशेत'], ['Dehu Road', 'देहू रोड']]],
      ['Mulshi', 'मुळशी', [['Paud', 'पौड'], ['Pirangut', 'पिरंगुट'], ['Hinjewadi', 'हिंजवडी'], ['Lavasa', 'लवासा'], ['Bhugaon', 'भुगाव']]],
      ['Purandar', 'पुरंदर', [['Saswad', 'सासवड'], ['Jejuri', 'जेजुरी'], ['Nira', 'नीरा'], ['Parinche', 'परिंचे']]],
      ['Shirur', 'शिरूर', [['Shirur', 'शिरूर'], ['Shikrapur', 'शिक्रापूर'], ['Ranjangaon', 'रांजणगाव'], ['Nhavare', 'न्हावरे'], ['Talegaon Dhamdhere', 'तळेगाव ढमढेरे']]],
      ['Velhe', 'वेल्हे', [['Velhe', 'वेल्हे'], ['Panshet', 'पानशेत'], ['Karanjawane', 'करंजवणे'], ['Margasani', 'मार्गासनी']]],
    ]),
  },
  {
    en: 'Raigad',
    mr: 'रायगड',
    talukas: buildTalukas([
      ['Alibag', 'अलिबाग', [['Alibag', 'अलिबाग'], ['Revdanda', 'रेवदंडा'], ['Nagaon', 'नागाव'], ['Kihim', 'किहीम'], ['Poynad', 'पोयनाड']]],
      ['Karjat', 'कर्जत', [['Karjat', 'कर्जत'], ['Neral', 'नेरळ'], ['Matheran', 'माथेरान'], ['Kashele', 'कशेळे']]],
      ['Khalapur', 'खालापूर', [['Khalapur', 'खालापूर'], ['Khopoli', 'खोपोली'], ['Chowk', 'चौक'], ['Savroli', 'सावरोली']]],
      ['Mahad', 'महाड', [['Mahad', 'महाड'], ['Birwadi', 'बिरवाडी'], ['Nate', 'नाते'], ['Dasgaon', 'दासगाव']]],
      ['Mangaon', 'माणगाव', [['Mangaon', 'माणगाव'], ['Goregaon', 'गोरेगाव'], ['Nizampur', 'निजामपूर'], ['Lonere', 'लोणेरे']]],
      ['Mhasala', 'म्हसळा', [['Mhasala', 'म्हसळा'], ['Mendadi', 'मेंदडी'], ['Khamgaon', 'खामगाव']]],
      ['Murud', 'मुरुड', [['Murud', 'मुरुड'], ['Kashid', 'काशिद'], ['Nandgaon', 'नांदगाव']]],
      ['Panvel', 'पनवेल', [['Panvel', 'पनवेल'], ['Kharghar', 'खारघर'], ['Kamothe', 'कामोठे'], ['Kalamboli', 'कळंबोली'], ['Rasayani', 'रसायनी']]],
      ['Pen', 'पेण', [['Pen', 'पेण'], ['Vadkhal', 'वडखळ'], ['Hamrapur', 'हमरापूर'], ['Kasu', 'कासू']]],
      ['Poladpur', 'पोलादपूर', [['Poladpur', 'पोलादपूर'], ['Lohare', 'लोहारे'], ['Kapade', 'कापडे']]],
      ['Roha', 'रोहा', [['Roha', 'रोहा'], ['Nagothane', 'नागोठणे'], ['Kolad', 'कोलाड'], ['Chanera', 'चाणेरा']]],
      ['Shrivardhan', 'श्रीवर्धन', [['Shrivardhan', 'श्रीवर्धन'], ['Harihareshwar', 'हरिहरेश्वर'], ['Diveagar', 'दिवेआगर']]],
      ['Sudhagad-Pali', 'सुधागड-पाली', [['Pali', 'पाली'], ['Jambhulpada', 'जांभूळपाडा'], ['Parali', 'परळी']]],
      ['Tala', 'तळा', [['Tala', 'तळा'], ['Medhe', 'मेढे'], ['Pitsai', 'पिटसई']]],
      ['Uran', 'उरण', [['Uran', 'उरण'], ['Mora', 'मोरा'], ['Karanja', 'करंजा'], ['Jasai', 'जासई']]],
    ]),
  },
  {
    en: 'Ratnagiri',
    mr: 'रत्नागिरी',
    talukas: buildTalukas([
      ['Ratnagiri', 'रत्नागिरी', [['Ratnagiri', 'रत्नागिरी'], ['Ganpatipule', 'गणपतीपुळे'], ['Pawas', 'पावस'], ['Hathkhamba', 'हाथखंबा'], ['Mirjole', 'मिरजोळे']]],
      ['Chiplun', 'चिपळूण', [['Chiplun', 'चिपळूण'], ['Kherdi', 'खेर्डी'], ['Savarde', 'सावर्डे'], ['Alore', 'अलोरे']]],
      ['Dapoli', 'दापोली', [['Dapoli', 'दापोली'], ['Harnai', 'हर्णे'], ['Murud', 'मुरुड'], ['Anjarle', 'आंजर्ले']]],
      ['Guhagar', 'गुहागर', [['Guhagar', 'गुहागर'], ['Palshet', 'पाळशेत'], ['Hedvi', 'हेदवी'], ['Abloli', 'अबलोल']]],
      ['Khed', 'खेड', [['Khed', 'खेड'], ['Lote', 'लोटे'], ['Bharne', 'भरणे'], ['Dhamnand', 'धामणंद']]],
      ['Lanja', 'लांजा', [['Lanja', 'लांजा'], ['Watul', 'वाटूळ'], ['Prabhavali', 'प्रभावळी']]],
      ['Mandangad', 'मंडणगड', [['Mandangad', 'मंडणगड'], ['Bankot', 'बाणकोट'], ['Devhare', 'देव्हारे']]],
      ['Rajapur', 'राजापूर', [['Rajapur', 'राजापूर'], ['Adivare', 'आडिवरे'], ['Oni', 'ओणी'], ['Pachal', 'पाचल']]],
      ['Sangameshwar', 'संगमेश्वर', [['Deorukh', 'देवरुख'], ['Sangameshwar', 'संगमेश्वर'], ['Makhajan', 'माखजन'], ['Sakharpa', 'साखरपा']]],
    ]),
  },
  {
    en: 'Sangli',
    mr: 'सांगली',
    talukas: buildTalukas([
      ['Miraj', 'मिरज', [['Sangli', 'सांगली'], ['Miraj', 'मिरज'], ['Kupwad', 'कुपवाड'], ['Budhgaon', 'बुधगाव'], ['Mhaisal', 'म्हैसाळ']]],
      ['Atpadi', 'आटपाडी', [['Atpadi', 'आटपाडी'], ['Dighanchi', 'दिघंची'], ['Kargani', 'करगणी']]],
      ['Jat', 'जत', [['Jat', 'जत'], ['Umadi', 'उमदी'], ['Sankh', 'संख'], ['Madgyal', 'माडग्याळ']]],
      ['Kadegaon', 'कडेगाव', [['Kadegaon', 'कडेगाव'], ['Kadepur', 'कडेपूर'], ['Tadsar', 'तडसर'], ['Wangikarwadi', 'वांगी']]],
      ['Kavathemahankal', 'कवठेमहांकाळ', [['Kavathemahankal', 'कवठेमहांकाळ'], ['Dhalgaon', 'ढालगाव'], ['Kuchi', 'कुची']]],
      ['Khanapur-Vita', 'खानापूर-विटा', [['Vita', 'विटा'], ['Khanapur', 'खानापूर'], ['Lengre', 'लेंगरे'], ['Bhalwani', 'भळवणी']]],
      ['Palus', 'पलूस', [['Palus', 'पलूस'], ['Kundal', 'कुंडल'], ['Kirloskarwadi', 'किर्लोस्करवाडी'], ['Ramanandnagar', 'रामानंदनगर']]],
      ['Shirala', 'शिराळा', [['Shirala', 'शिराळा'], ['Kokrud', 'कोकरूड'], ['Sagaon', 'सागाव'], ['Charan', 'चरण']]],
      ['Tasgaon', 'तासगाव', [['Tasgaon', 'तासगाव'], ['Savalaj', 'सावळज'], ['Manerajuri', 'मणेराजुरी'], ['Visapur', 'विसापूर']]],
      ['Walwa-Islampur', 'वाळवा-इस्लामपूर', [['Islampur', 'इस्लामपूर'], ['Ashta', 'आष्टा'], ['Walwa', 'वाळवा'], ['Kasegaon', 'कासेगाव'], ['Takari', 'ताकारी']]],
    ]),
  },
  {
    en: 'Satara',
    mr: 'सातारा',
    talukas: buildTalukas([
      ['Satara', 'सातारा', [['Satara', 'सातारा'], ['Nagthane', 'नागठाणे'], ['Limb', 'लिंब'], ['Khed', 'खेड'], ['Sajjangad', 'सज्जनगड']]],
      ['Jaoli', 'जावळी', [['Medha', 'मेढा'], ['Kudal', 'कुडाळ'], ['Bamnoli', 'बामणोली']]],
      ['Karad', 'कराड', [['Karad', 'कराड'], ['Malkapur', 'मलकापूर'], ['Umbraj', 'उंब्रज'], ['Masur', 'मसूर'], ['Ogalewadi', 'ओगलेवाडी']]],
      ['Khandala', 'खंडाळा', [['Khandala', 'खंडाळा'], ['Shirwal', 'शिरवळ'], ['Lonand', 'लोणंद'], ['Pargaon', 'पारगाव']]],
      ['Khatav', 'खटाव', [['Vaduj', 'वडूज'], ['Pusegaon', 'पुसेगाव'], ['Mayani', 'मायणी'], ['Khatav', 'खटाव']]],
      ['Koregaon', 'कोरेगाव', [['Koregaon', 'कोरेगाव'], ['Rahimatpur', 'रहिमतपूर'], ['Satara Road', 'सातारा रोड'], ['Pimpode Budruk', 'पिंपोडे बुद्रुक']]],
      ['Mahabaleshwar', 'महाबळेश्वर', [['Mahabaleshwar', 'महाबळेश्वर'], ['Panchgani', 'पाचगणी'], ['Bhilar', 'भिलार']]],
      ['Man', 'माण', [['Dahiwadi', 'दहीवडी'], ['Mhaswad', 'म्हसवड'], ['Gondawale', 'गोंदवले'], ['Shingnapur', 'शिंगणापूर']]],
      ['Patan', 'पाटण', [['Patan', 'पाटण'], ['Koynanagar', 'कोयनानगर'], ['Malharpeth', 'मल्हारपेठ'], ['Tarale', 'तारळे']]],
      ['Phaltan', 'फलटण', [['Phaltan', 'फलटण'], ['Sakharwadi', 'साखरवाडी'], ['Barad', 'बरड'], ['Girvi', 'गिरवी']]],
      ['Wai', 'वाई', [['Wai', 'वाई'], ['Bhuinj', 'भुईंज'], ['Pachwad', 'पाचवड'], ['Dhom', 'धोम']]],
    ]),
  },
  {
    en: 'Sindhudurg',
    mr: 'सिंधुदुर्ग',
    talukas: buildTalukas([
      ['Kudal', 'कुडाळ', [['Kudal', 'कुडाळ'], ['Oros', 'ओरोस'], ['Pinguli', 'पिंगुळी'], ['Walawal', 'वालावल']]],
      ['Devgad', 'देवगड', [['Devgad', 'देवगड'], ['Jamsande', 'जामसंडे'], ['Vijaydurg', 'विजयदुर्ग'], ['Kunkeshwar', 'कुणकेश्वर']]],
      ['Dodamarg', 'दोडामार्ग', [['Dodamarg', 'दोडामार्ग'], ['Bhedshi', 'भेडशी'], ['Sasoli', 'सासोली']]],
      ['Kankavli', 'कणकवली', [['Kankavli', 'कणकवली'], ['Janavli', 'जानवली'], ['Phonda Ghat', 'फोंडा घाट'], ['Nandgaon', 'नांदगाव']]],
      ['Malvan', 'मालवण', [['Malvan', 'मालवण'], ['Tarkarli', 'तारकर्ली'], ['Chauke', 'चौके'], ['Achara', 'आचरा']]],
      ['Sawantwadi', 'सावंतवाडी', [['Sawantwadi', 'सावंतवाडी'], ['Amboli', 'आंबोली'], ['Banda', 'बांदा'], ['Masure', 'मसुरे']]],
      ['Vaibhavwadi', 'वैभववाडी', [['Vaibhavwadi', 'वैभववाडी'], ['Bhuibawada', 'भुईबावडा'], ['Kharepatan', 'खारेपाटण']]],
      ['Vengurla', 'वेंगुर्ला', [['Vengurla', 'वेंगुर्ला'], ['Shiroda', 'शिरोडा'], ['Redi', 'रेडी'], ['Mochemad', 'मोचेमाड']]],
    ]),
  },
  {
    en: 'Solapur',
    mr: 'सोलापूर',
    talukas: buildTalukas([
      ['Solapur North', 'सोलापूर उत्तर', [['Solapur', 'सोलापूर'], ['Bale', 'बाळे'], ['Shelgi', 'शेळगी'], ['Nannaj', 'नान्नज']]],
      ['Solapur South', 'सोलापूर दक्षिण', [['Hotgi', 'होटगी'], ['Mandrup', 'मंद्रूप'], ['Kumbhari', 'कुंभारी'], ['Boramani', 'बोरामणी']]],
      ['Akkalkot', 'अक्कलकोट', [['Akkalkot', 'अक्कलकोट'], ['Dudhani', 'दुधनी'], ['Maindargi', 'मैंदर्गी'], ['Waghdari', 'वाघदरी']]],
      ['Barshi', 'बार्शी', [['Barshi', 'बार्शी'], ['Vairag', 'वैराग'], ['Pangri', 'पांगरी'], ['Pangaon', 'पानगाव']]],
      ['Karmala', 'करमाळा', [['Karmala', 'करमाळा'], ['Jeur', 'जेऊर'], ['Kem', 'केम'], ['Korti', 'कोर्टी']]],
      ['Madha', 'माढा', [['Madha', 'माढा'], ['Kurduwadi', 'कुर्डूवाडी'], ['Modnimb', 'मोडनिंब'], ['Tembhurni', 'टेंभुर्णी']]],
      ['Malshiras', 'माळशिरस', [['Malshiras', 'माळशिरस'], ['Akluj', 'अकलूज'], ['Natepute', 'नातेपुते'], ['Velapur', 'वेळापूर'], ['Mhalung', 'म्हाळुंग']]],
      ['Mangalwedha', 'मंगळवेढा', [['Mangalwedha', 'मंगळवेढा'], ['Huljanti', 'हुळजंती'], ['Marawade', 'मरवडे']]],
      ['Mohol', 'मोहोळ', [['Mohol', 'मोहोळ'], ['Kamati', 'कामती'], ['Ankoli', 'अंकोली'], ['Penur', 'पेनूर']]],
      ['Pandharpur', 'पंढरपूर', [['Pandharpur', 'पंढरपूर'], ['Karkamb', 'करकंब'], ['Bhalawani', 'भाळवणी'], ['Kasegaon', 'कासेगाव']]],
      ['Sangola', 'सांगोला', [['Sangola', 'सांगोला'], ['Jawala', 'जवळा'], ['Mahud', 'महूद'], ['Nazare', 'नाझरे']]],
    ]),
  },
  {
    en: 'Thane',
    mr: 'ठाणे',
    talukas: buildTalukas([
      ['Thane', 'ठाणे', [['Thane', 'ठाणे'], ['Mira Bhayandar', 'मीरा भाईंदर'], ['Ghodbunder', 'घोडबंदर'], ['Kalwa', 'कळवा'], ['Mumbra', 'मुंब्रा']]],
      ['Ambernath', 'अंबरनाथ', [['Ambernath', 'अंबरनाथ'], ['Badlapur', 'बदलापूर'], ['Vangani', 'वांगणी']]],
      ['Bhiwandi', 'भिवंडी', [['Bhiwandi', 'भिवंडी'], ['Padgha', 'पडघा'], ['Anjur', 'अंजूर'], ['Kon', 'कोन']]],
      ['Kalyan', 'कल्याण', [['Kalyan', 'कल्याण'], ['Dombivli', 'डोंबिवली'], ['Titwala', 'टिटवाळा'], ['Manda', 'मांडा']]],
      ['Murbad', 'मुरबाड', [['Murbad', 'मुरबाड'], ['Tokawade', 'टोकावडे'], ['Saralgaon', 'सरळगाव']]],
      ['Shahapur', 'शहापूर', [['Shahapur', 'शहापूर'], ['Asangaon', 'आसनगाव'], ['Kasara', 'कसारा'], ['Khardi', 'खर्डी']]],
      ['Ulhasnagar', 'उल्हासनगर', [['Ulhasnagar', 'उल्हासनगर'], ['Vithalwadi', 'विठ्ठलवाडी']]],
    ]),
  },
  {
    en: 'Wardha',
    mr: 'वर्धा',
    talukas: buildTalukas([
      ['Wardha', 'वर्धा', [['Wardha', 'वर्धा'], ['Sevagram', 'सेवाग्राम'], ['Paunar', 'पवनार'], ['Sawangi', 'सावंगी']]],
      ['Arvi', 'आर्वी', [['Arvi', 'आर्वी'], ['Rohna', 'रोहणा'], ['Khadki', 'खडकी']]],
      ['Ashti', 'आष्टी', [['Ashti', 'आष्टी'], ['Sahoor', 'साहूर'], ['Tarkheda', 'तारखेडा']]],
      ['Deoli', 'देवळी', [['Deoli', 'देवळी'], ['Pulgaon', 'पुलगाव'], ['Nachangaon', 'नाचणगाव']]],
      ['Hinganghat', 'हिंगणघाट', [['Hinganghat', 'हिंगणघाट'], ['Wadner', 'वडनेर'], ['Pohna', 'पोहणा']]],
      ['Karanja', 'कारंजा', [['Karanja Ghadge', 'कारंजा घाडगे'], ['Thana', 'ठाणा']]],
      ['Samudrapur', 'समुद्रपूर', [['Samudrapur', 'समुद्रपूर'], ['Girad', 'गिरड'], ['Jamb', 'जांब']]],
      ['Seloo', 'सेलू', [['Seloo', 'सेलू'], ['Sindi Railway', 'सिंदी रेल्वे'], ['Hingni', 'हिंगणी']]],
    ]),
  },
  {
    en: 'Washim',
    mr: 'वाशीम',
    talukas: buildTalukas([
      ['Washim', 'वाशीम', [['Washim', 'वाशीम'], ['Ansing', 'अनसिंग'], ['Kinhiraja', 'किन्हीराजा']]],
      ['Karanja', 'कारंजा', [['Karanja Lad', 'कारंजा लाड'], ['Kamargaon', 'कामरगाव'], ['Dhanaj', 'धनज']]],
      ['Malegaon', 'मालेगाव', [['Malegaon', 'मालेगाव'], ['Shirpur Jain', 'शिरपूर जैन'], ['Medshi', 'मेडशी']]],
      ['Mangrulpir', 'मंगरुळपीर', [['Mangrulpir', 'मंगरुळपीर'], ['Shelu Bazar', 'शेलू बाजार'], ['Asegaon', 'आसेगाव']]],
      ['Manora', 'मानोरा', [['Manora', 'मानोरा'], ['Pohradevi', 'पोहरादेवी'], ['Kupta', 'कुप्टा']]],
      ['Risod', 'रिसोड', [['Risod', 'रिसोड'], ['Loni Budruk', 'लोणी बुद्रुक'], ['Kenwad', 'केनवड']]],
    ]),
  },
  {
    en: 'Yavatmal',
    mr: 'यवतमाळ',
    talukas: buildTalukas([
      ['Yavatmal', 'यवतमाळ', [['Yavatmal', 'यवतमाळ'], ['Wadgaon', 'वडगाव'], ['Lohara', 'लोहारा'], ['Akpuri', 'अकपुरी']]],
      ['Arni', 'आर्णी', [['Arni', 'आर्णी'], ['Jawala', 'जवळा'], ['Loni', 'लोणी']]],
      ['Babhulgaon', 'बाभूळगाव', [['Babhulgaon', 'बाभूळगाव'], ['Pahur', 'पहूर'], ['Rani Amravati', 'राणी अमरावती']]],
      ['Darwha', 'दारव्हा', [['Darwha', 'दारव्हा'], ['Bori Arab', 'बोरी अरब'], ['Ladkhed', 'लाडखेड']]],
      ['Digras', 'दिग्रस', [['Digras', 'दिग्रस'], ['Kalgaon', 'काळगाव'], ['Singad', 'सिंगड']]],
      ['Ghatanji', 'घाटंजी', [['Ghatanji', 'घाटंजी'], ['Parwa', 'पारवा'], ['Saikheda', 'सायखेडा']]],
      ['Kalamb', 'कळंब', [['Kalamb', 'कळंब'], ['Jodmoha', 'जोडमोहा'], ['Pardi', 'पारडी']]],
      ['Kelapur-Pandharkawada', 'केळापूर-पांढरकवडा', [['Pandharkawada', 'पांढरकवडा'], ['Kelapur', 'केळापूर'], ['Runza', 'रुंझा']]],
      ['Mahagaon', 'महागाव', [['Mahagaon', 'महागाव'], ['Fulsawangi', 'फुलसावंगी'], ['Kali', 'काळी']]],
      ['Maregaon', 'मारेगाव', [['Maregaon', 'मारेगाव'], ['Mardi', 'मार्डी'], ['Karanji', 'करंजी']]],
      ['Ner', 'नेर', [['Ner', 'नेर'], ['Malkhed', 'मालखेड'], ['Shirajgaon', 'शिरजगाव']]],
      ['Pusad', 'पुसद', [['Pusad', 'पुसद'], ['Khandala', 'खंडाळा'], ['Shilona', 'शिलोणा'], ['Gahuli', 'गहुली']]],
      ['Ralegaon', 'राळेगाव', [['Ralegaon', 'राळेगाव'], ['Wadki', 'वडकी'], ['Zadgaon', 'झाडगाव']]],
      ['Umarkhed', 'उमरखेड', [['Umarkhed', 'उमरखेड'], ['Dhanki', 'ढाणकी'], ['Bittargaon', 'बिट्टरगाव']]],
      ['Wani', 'वणी', [['Wani', 'वणी'], ['Ghonsa', 'घोन्सा'], ['Shirpur', 'शिरपूर']]],
      ['Zari Jamani', 'झरी जामणी', [['Zari Jamani', 'झरी जामणी'], ['Mukutban', 'मुकुटबन'], ['Patapangra', 'पाटपांगरा']]],
    ]),
  },
];

export function findDistrict(districtEn: string): MaharashtraDistrict | undefined {
  return MAHARASHTRA_DISTRICTS.find(
    (d) => d.en.toLowerCase() === districtEn.toLowerCase()
  );
}

export function getTalukasForDistrict(districtEn: string): MaharashtraTaluka[] {
  return findDistrict(districtEn)?.talukas ?? [];
}

export function getVillagesForTaluka(
  districtEn: string,
  talukaEn: string
): MaharashtraVillage[] {
  const talukas = getTalukasForDistrict(districtEn);
  return (
    talukas.find((t) => t.en.toLowerCase() === talukaEn.toLowerCase())?.villages ?? []
  );
}

export function translateDistrict(districtEn: string, lang: Language): string {
  if (!districtEn) return '';
  if (lang === 'en') return districtEn;
  return findDistrict(districtEn)?.mr ?? districtEn;
}

export function translateTaluka(
  districtEn: string,
  talukaEn: string,
  lang: Language
): string {
  if (!talukaEn) return '';
  if (lang === 'en') return talukaEn;
  const taluka = getTalukasForDistrict(districtEn).find(
    (t) => t.en.toLowerCase() === talukaEn.toLowerCase()
  );
  return taluka?.mr ?? talukaEn;
}

export function translateVillage(
  districtEn: string,
  talukaEn: string,
  villageEn: string,
  lang: Language
): string {
  if (!villageEn) return '';
  if (lang === 'en') return villageEn;
  const village = getVillagesForTaluka(districtEn, talukaEn).find(
    (v) => v.en.toLowerCase() === villageEn.toLowerCase()
  );
  return village?.mr ?? villageEn;
}

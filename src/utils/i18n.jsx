import { createContext, useContext, useState, useEffect } from 'react';

const dict = {
  en: {
    // Navigation & Global
    home: 'Home',
    about: 'About Us',
    services: 'Services',
    work: 'Our Work',
    team: 'Team',
    careers: 'Careers',
    contact: 'Contact',
    aiAssistant: 'AI Strategy',
    book: 'Book a Consultation',
    explore: 'Explore Services',
    exploreServices: 'Explore Services',
    viewAll: 'View All',
    company: 'Company',
    servicesText: 'Services',
    legal: 'Legal',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    allRightsReserved: 'All rights reserved.',
    disclaimer: 'Strict Confidentiality: MatShakti operates exclusively under bilateral non-disclosure agreements with political entities and candidates.',
    
    // TopBar & Header
    servicesBadge: 'SERVICES',
    livePulse: 'LIVE PULSE',
    warRoomConsole: 'War Room Console',
    
    // Ticker items
    ticker1: '🗳️ Lok Sabha & Parliamentary Strategy',
    ticker2: '🏛️ Vidhan Sabha Assembly Campaigns',
    ticker3: '📊 Demographic & Public Opinion Analytics',
    ticker4: '🏙️ Municipal & Urban Civic Polls',
    ticker5: '⚡ Candidate Persona & Perception Warfare',
    ticker6: '🎯 Panna Pramukh & Cadre Mobilization',
    ticker7: '🛡️ Polling-Day GOTV & Booth Defense',
    ticker8: '📡 Real-Time Voter Pulse & Telemetry',

    // Hero Section
    heroBadge: 'ELECTION CAMPAIGN WAR ROOM',
    heroTitlePart1: 'Campaigns Built on Data.',
    heroTitlePart2: 'Won on the Ground.',
    heroSub: 'End-to-end election management: voter research, demographic insights, digital perception, and real-time war room execution.',
    heroCtaPrimary: 'Book Strategy Consultation',
    heroCtaSecondary: 'Explore Services',
    ndaBadge: '100% Strict NDA Secrecy',
    eciBadge: 'ECI Compliant',
    warroomBadge: '24/7 Strategic War Room Desk',
    
    // Telemetry Card
    warRoomIntel: 'WAR ROOM INTELLIGENCE',
    telemetryConst: 'TELEMETRY: CONSTITUENCY #104',
    voterSentiment: 'Voter Sentiment',
    swing: 'Swing',
    boothCadre: 'Booth Cadre',
    groundLog: 'Real-Time Ground Log',
    log1: 'Booth #142: Door-to-door Wave 3 done (412 families).',
    log2: 'Digital Cell: Viral youth video reached 140K+ views.',
    log3: 'Field Track: Undecided voters shifted +8.6% post-rally.',
    strategyDesk: '24/7 Strategy Desk',
    connect: 'Connect',
    seatWinRate: '94.8% Seat Win Rate',
    gotvEngine: 'GOTV Precision Engine',
    
    // Stats Strip
    statCampaigns: 'Campaigns Managed',
    statVoters: 'Voters Reached',
    statAccuracy: 'Booth Win Accuracy',
    statStates: 'States & UTs Covered',
    
    // Pillars Section
    pillarsBadge: 'THE 360° CAMPAIGN ENGINE',
    pillarsTitle: 'From Baseline Polls to Booth Defense: Complete Electoral Campaign Lifecycle',
    pillarsDesc: 'Traditional campaigns fail in silos. MatShakti integrates survey research, field cadre mobilization, and digital media into one disciplined command structure.',
    p1Badge: 'Data First',
    p1Title: 'Constituency Intelligence',
    p1Desc: 'Booth-level demographic mapping, voter sentiment tracking, and anti-incumbency audits.',
    p2Badge: 'On-Ground',
    p2Title: 'Hyper-Local Ground Cadre',
    p2Desc: 'Panna Pramukh network mobilization with daily GPS-verified door-to-door coverage.',
    p3Badge: '24/7 Digital',
    p3Title: 'Digital Perception War Room',
    p3Desc: 'Localized WhatsApp broadcast networks, regional viral video units, and crisis response.',
    p4Badge: 'Polling Day',
    p4Title: 'Election-Day GOTV Engine',
    p4Desc: 'Hour-by-hour turnout tracking, voter slip reach, and booth defense till 6:00 PM.',
    
    // Process Section
    processBadge: 'WAR ROOM METHODOLOGY',
    processTitle: 'The 5-Stage Electoral Playbook',
    processSub: 'A disciplined, time-tested framework deployed across assembly and parliamentary constituencies.',
    step1Title: 'Recon & Survey',
    step1Desc: 'Demographic audit and mood index across every booth.',
    step2Title: 'Narrative Strategy',
    step2Desc: 'Candidate positioning, local manifesto, and vulnerability mapping.',
    step3Title: 'Cadre Deployment',
    step3Desc: 'Booth managers, volunteer grids, and verified communication trees.',
    step4Title: 'Digital Blitzkrieg',
    step4Desc: 'Micro-targeted regional video assets and WhatsApp outreach.',
    step5Title: 'Polling Day GOTV',
    step5Desc: 'Real-time voting turnout synchronization and voter mobilization.',
    
    // Featured Sections
    vertBadge: 'CORE VERTICALS',
    vertTitle: 'Specialized Election Campaign Capabilities',
    vertSub: 'Engineered for parliamentary, legislative assembly, and civic body battlegrounds across India.',
    allServices: 'Explore All 12 Capabilities',
    
    workBadge: 'PROVEN TRACK RECORD',
    workTitle: 'Battleground Victories & Electoral Turnarounds',
    workSub: 'Exemplary case studies demonstrating our strategic interventions and field execution.',
    viewCaseStudy: 'View Battleground Case Study',
    allVictories: 'View All Electoral Victories',
    
    // 360 Pillars & Details
    learnMethodology: 'Learn About Our Methodology',
    whyElectionsWon: 'Why Elections Are Won Here',
    fullCycle: 'Full Cycle',
    constMapping: 'Constituency Mapping',
    constMappingBadge: '100% Granular',
    constMappingDesc: 'Voters engaged on local grievances, scheme impact, and grassroots community leaders.',
    candidatePos: 'Candidate Positioning',
    candidatePosBadge: 'Leader Persona',
    candidatePosDesc: 'Targeted speeches, public padayatras, and localized constituency manifestos.',
    pollingGotv: 'Polling Day GOTV',
    pollingGotvBadge: 'Max Vote Cast',
    pollingGotvDesc: 'Live booth agent tracking ensuring every committed voter casts their ballot.',
    readyToSecure: 'Ready to secure your constituency?',
    scheduleBriefing: 'Schedule Confidential Briefing',
    whyChooseTitle: 'Why Candidates Choose MatShakti',
    whyChooseSub: 'We deploy battle-tested campaign managers directly into your election war room.',
    methodologyReady: 'Methodology ready',
    phase: 'PHASE',
    executionReady: 'Execution Ready',
    roadmapTitle: '5-Stage Electoral War Plan',
    roadmapSub: 'A disciplined timeline from initial reconnaissance to counting-day victory.',
    servicesTitle: '360° Campaign Services',
    servicesSub: 'Twelve specialized verticals working in sync to deliver winning mandates.',
    viewAllServices: 'View All 12 Campaign Services',
    victoriesTitle: 'Battleground Victories & Case Studies',
    victoriesSub: 'Proven results delivered in high-stakes Parliamentary and Assembly elections.',
    noProjects: 'Case studies will appear here once published.',
    viewAllProjects: 'View All Case Studies',
    directHotline: 'Direct Hotline',
    rapidGround: 'Rapid Ground Deployment',

    // Testimonials
    testimonialsTitle: 'Trusted by Political Leaders & Campaign Chiefs',
    testimonialsSub: 'Direct feedback from candidates and state campaign directors who partnered with our war rooms.',
    verifiedEndorsements: 'Verified endorsements will appear here.',
    sampleEndorsement: 'Sample Endorsement',
    
    // Final Action Banner
    briefingBadge: 'CONFIDENTIAL WAR ROOM BRIEFING',
    briefingTitle: 'Preparing for an Upcoming Election?',
    briefingSub: 'Connect with our strategy desk with your constituency details for a confidential 30-minute preliminary assessment.',
    briefingCta: 'Book War Room Consultation',
    zeroDataLeakage: 'Zero Data Leakage',
    strictNDA: 'Non-Disclosure Agreement (NDA)',
  },
  hi: {
    // Navigation & Global
    home: 'होम',
    about: 'हमारे बारे में',
    services: 'सेवाएं',
    work: 'हमारा कार्य',
    team: 'टीम',
    careers: 'करियर',
    contact: 'संपर्क करें',
    aiAssistant: 'एआई रणनीति',
    book: 'परामर्श बुक करें',
    explore: 'सेवाएं देखें',
    exploreServices: 'सेवाएं देखें',
    viewAll: 'सभी देखें',
    company: 'कंपनी',
    servicesText: 'सेवाएं',
    legal: 'कानूनी',
    privacyPolicy: 'गोपनीयता नीति',
    termsConditions: 'नियम और शर्तें',
    allRightsReserved: 'सर्वाधिकार सुरक्षित।',
    disclaimer: 'सख्त गोपनीयता: MatShakti राजनीतिक दलों और प्रत्याशियों के साथ द्विपक्षीय गैर-प्रकटीकरण समझौतों (NDA) के तहत कार्य करता है।',
    
    // TopBar & Header
    servicesBadge: 'सेवाएं',
    livePulse: 'लाइव पल्स',
    warRoomConsole: 'वॉर रूम कंसोल',
    
    // Ticker items
    ticker1: '🗳️ लोकसभा व संसदीय चुनाव रणनीति',
    ticker2: '🏛️ विधानसभा चुनाव अभियान',
    ticker3: '📊 जनसांख्यिकीय व जनमत सर्वेक्षण विश्लेषण',
    ticker4: '🏙️ नगर निगम व स्थानीय निकाय चुनाव',
    ticker5: '⚡ प्रत्याशी छवि निर्माण व परसेप्शन प्रबंधन',
    ticker6: '🎯 पन्ना प्रमुख व कैडर लामबंदी',
    ticker7: '🛡️ मतदान दिवस GOTV व बूथ सुरक्षा',
    ticker8: '📡 रीयल-टाइम मतदाता नब्ज व टेलीमेट्री',

    // Hero Section
    heroBadge: 'चुनावी अभियान वॉर रूम',
    heroTitlePart1: 'डेटा पर बनी रणनीति।',
    heroTitlePart2: 'ज़मीन पर चुनावी विजय।',
    heroSub: 'एंड-टू-एंड चुनाव प्रबंधन: मतदाता अनुसंधान, जनसांख्यिकी विश्लेषण, डिजिटल परसेप्शन और 24/7 वॉर रूम संचालन।',
    heroCtaPrimary: 'रणनीतिक परामर्श बुक करें',
    heroCtaSecondary: 'हमारी सेवाएं देखें',
    ndaBadge: '100% सख्त एनडीए गोपनीयता',
    eciBadge: 'चुनाव आयोग (ECI) अनुरूप',
    warroomBadge: '24/7 रणनीतिक वॉर रूम डेस्क',
    
    // Telemetry Card
    warRoomIntel: 'वॉर रूम इंटेलिजेंस',
    telemetryConst: 'टेलीमेट्री: निर्वाचन क्षेत्र #104',
    voterSentiment: 'मतदाता रुझान',
    swing: 'बढ़त',
    boothCadre: 'बूथ कार्यकर्ता',
    groundLog: 'रीयल-टाइम ग्राउंड रिपोर्ट',
    log1: 'बूथ #142: घर-घर तीसरा चरण पूर्ण (412 परिवार)।',
    log2: 'डिजिटल सेल: युवा संवाद वीडियो पर 140K+ व्यूज।',
    log3: 'फील्ड रिपोर्ट: जनसभा के बाद अनिश्चित मतदाताओं में +8.6% का झुकाव।',
    strategyDesk: '24/7 रणनीति डेस्क',
    connect: 'जुड़ें',
    seatWinRate: '94.8% सीट जीत दर',
    gotvEngine: 'मतदान-दिवस मोबिलाइज़ेशन',
    
    // Stats Strip
    statCampaigns: 'संचालित चुनावी अभियान',
    statVoters: 'पहुंचे हुए कुल मतदाता',
    statAccuracy: 'बूथ विजय सटीकता',
    statStates: 'कवर किए गए राज्य व केंद्रशासित प्रदेश',
    
    // Pillars Section
    pillarsBadge: '360° चुनावी अभियान इंजन',
    pillarsTitle: 'सर्वेक्षण से लेकर बूथ सुरक्षा तक: संपूर्ण चुनावी अभियान जीवनचक्र',
    pillarsDesc: 'पारंपरिक चुनाव अलग-अलग दिशाओं में बिखर जाते हैं। MatShakti सर्वेक्षण अनुसंधान, कैडर प्रबंधन और डिजिटल मीडिया को एक अनुशासित वॉर रूम में जोड़ता है।',
    p1Badge: 'डेटा आधारित',
    p1Title: 'निर्वाचन क्षेत्र इंटेलिजेंस',
    p1Desc: 'बूथ-स्तरीय जनसांख्यिकी मैपिंग, मतदाता रुझान ट्रैकिंग और सत्ता-विरोधी लहर का सटीक विश्लेषण।',
    p2Badge: 'ज़मीनी कैडर',
    p2Title: 'सक्रिय ज़मीनी कैडर नेटवर्क',
    p2Desc: 'पन्ना प्रमुख नेटवर्क का सशक्तिकरण और जीपीएस-सत्यापित घर-घर जनसंपर्क अभियान।',
    p3Badge: '24/7 डिजिटल',
    p3Title: 'डिजिटल परसेप्शन वॉर रूम',
    p3Desc: 'क्षेत्रीय व्हाट्सएप ब्रॉडकास्ट नेटवर्क, वायरल वीडियो निर्माण और तीव्र संकट प्रबंधन।',
    p4Badge: 'मतदान दिवस',
    p4Title: 'मतदान-दिवस GOTV इंजन',
    p4Desc: 'घंटे-दर-घंटे मतदान प्रतिशत ट्रैकिंग, मतदाता पर्ची वितरण और शाम 6:00 बजे तक बूथ सुरक्षा।',
    
    // Process Section
    processBadge: 'वॉर रूम कार्यप्रणाली',
    processTitle: '5-चरणीय चुनावी विजय योजना',
    processSub: 'संसदीय एवं विधानसभा चुनावों में सफलतापूर्वक परखी गई अनुशासित रणनीतिक प्रक्रिया।',
    step1Title: 'सर्वेक्षण और अनुसंधान',
    step1Desc: 'प्रत्येक बूथ पर जनसांख्यिकीय ऑडिट और मतदाता मूड इंडेक्स।',
    step2Title: 'विमर्श और नैरेटिव रणनीति',
    step2Desc: 'प्रत्याशी की छवि निर्माण, स्थानीय घोषणापत्र और कमज़ोरियों का विश्लेषण।',
    step3Title: 'कैडर व कार्यकर्ता तैनाती',
    step3Desc: 'बूथ प्रमुख, वालंटियर ग्रिड और सत्यापित संचार नेटवर्क।',
    step4Title: 'डिजिटल संचार अभियान',
    step4Desc: 'सूक्ष्म-लक्षित स्थानीय वीडियो प्रचार और व्हाट्सएप जनसंपर्क।',
    step5Title: 'मतदान-दिवस मोबिलाइज़ेशन',
    step5Desc: 'रीयल-टाइम मतदान प्रतिशत ट्रैकिंग और मतदाताओं को पोलिंग बूथ तक लाना।',
    
    // Featured Sections
    vertBadge: 'मुख्य सेवाएं',
    vertTitle: 'विशेषीकृत चुनावी अभियान सेवाएं',
    vertSub: 'पूरे भारत में लोकसभा, विधानसभा और नगर निकाय चुनावों के लिए तैयार विशेष रणनीतिक सेवाएं।',
    allServices: 'सभी 12 सेवाएं देखें',
    
    workBadge: 'प्रमाणित ट्रैक रिकॉर्ड',
    workTitle: 'चुनावी जीत और रणनीतिक केस स्टडी',
    workSub: 'रणनीतिक हस्तक्षेप और ज़मीनी क्रियान्वयन को दर्शाने वाले हमारे प्रमुख चुनावी केस स्टडी।',
    viewCaseStudy: 'केस स्टडी देखें',
    allVictories: 'सभी चुनावी जीत देखें',
    
    // 360 Pillars & Details
    learnMethodology: 'हमारी कार्यप्रणाली समझें',
    whyElectionsWon: 'चुनाव यहाँ क्यों जीते जाते हैं',
    fullCycle: 'पूर्ण चक्र',
    constMapping: 'निर्वाचन क्षेत्र मैपिंग',
    constMappingBadge: '100% सूक्ष्म',
    constMappingDesc: 'स्थानीय समस्याओं, योजनाओं के प्रभाव और ज़मीनी समुदाय के मुद्दों पर मतदाताओं से जुड़ाव।',
    candidatePos: 'प्रत्याशी छवि निर्माण',
    candidatePosBadge: 'नेता व्यक्तित्व',
    candidatePosDesc: 'लक्षित भाषण, पदयात्राएं और स्थानीय निर्वाचन क्षेत्र घोषणापत्र।',
    pollingGotv: 'मतदान-दिवस GOTV',
    pollingGotvBadge: 'अधिकतम मतदान',
    pollingGotvDesc: 'लाइव बूथ एजेंट ट्रैकिंग जिससे यह सुनिश्चित हो कि हर समर्थक मतदाता वोट डाले।',
    readyToSecure: 'क्या आप अपने निर्वाचन क्षेत्र को सुरक्षित करने के लिए तैयार हैं?',
    scheduleBriefing: 'गोपनीय ब्रीफिंग शेड्यूल करें',
    whyChooseTitle: 'उम्मीदवार MatShakti को क्यों चुनते हैं',
    whyChooseSub: 'हम आपके चुनावी वॉर रूम में सीधे अनुभवी अभियान प्रबंधकों को तैनात करते हैं।',
    methodologyReady: 'कार्यप्रणाली तैयार',
    phase: 'चरण',
    executionReady: 'कार्यान्वयन के लिए तैयार',
    roadmapTitle: '5-चरणीय चुनावी रणनीति',
    roadmapSub: 'प्रारंभिक सर्वेक्षण से लेकर मतगणना के दिन जीत तक की एक अनुशासित समयरेखा।',
    servicesTitle: '360° चुनावी अभियान सेवाएं',
    servicesSub: 'जीत सुनिश्चित करने के लिए तालमेल में काम करने वाले 12 विशेष विभाग।',
    viewAllServices: 'सभी 12 अभियान सेवाएं देखें',
    victoriesTitle: 'चुनावी जीत और केस स्टडी',
    victoriesSub: 'लोकसभा और विधानसभा चुनावों में हासिल किए गए प्रमाणित परिणाम।',
    noProjects: 'प्रकाशित होने के बाद केस स्टडी यहां दिखाई देंगे।',
    viewAllProjects: 'सभी केस स्टडी देखें',
    directHotline: 'डायरेक्ट हेल्पलाइन',
    rapidGround: 'तीव्र ज़मीनी तैनाती',

    // Testimonials
    testimonialsTitle: 'राजनीतिक नेताओं और अभियान प्रभारियों का विश्वास',
    testimonialsSub: 'हमारे वॉर रूम के साथ मिलकर चुनाव लड़ने वाले उम्मीदवारों और अभियान निदेशकों का प्रत्यक्ष अनुभव।',
    verifiedEndorsements: 'सत्यापित अनुशंसाएं यहां प्रदर्शित होंगी।',
    sampleEndorsement: 'नमूना अनुशंसा',
    
    // Final Action Banner
    briefingBadge: 'गोपनीय वॉर रूम परामर्श',
    briefingTitle: 'क्या आप आगामी चुनाव की तैयारी कर रहे हैं?',
    briefingSub: 'अपने निर्वाचन क्षेत्र के विवरण के साथ हमारी रणनीति टीम से गोपनीय 30 मिनट के प्रारंभिक मूल्यांकन के लिए संपर्क करें।',
    briefingCta: 'वॉर रूम परामर्श बुक करें',
    zeroDataLeakage: 'शून्य डेटा रिसाव',
    strictNDA: 'गैर-प्रकटीकरण समझौता (NDA)',
  }
};

const Ctx = createContext({ lang: 'en', setLang: () => {}, t: (k, fallback = '') => fallback || k });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }) {
  const [lang, setL] = useState(() => localStorage.getItem('lang') || 'en');
  
  const setLang = (l) => {
    setL(l);
    localStorage.setItem('lang', l);
    document.documentElement.lang = l;
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (k, fallback = '') => {
    if (dict[lang] && dict[lang][k]) return dict[lang][k];
    if (dict.en && dict.en[k]) return dict.en[k];
    return fallback || k;
  };

  return (
    <Ctx.Provider value={{ lang, setLang, t, dict }}>
      {children}
    </Ctx.Provider>
  );
}

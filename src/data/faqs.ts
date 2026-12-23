export type FaqCategory = 'about' | 'notices' | 'services' | 'website';

export interface Faq {
  id: string;
  category: FaqCategory;
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
}

export const FAQ_CATEGORIES: Record<FaqCategory, { en: string; hi: string }> = {
  about: { en: 'About the RWA', hi: 'आरडब्ल्यूए के बारे में' },
  notices: { en: 'Notices & meetings', hi: 'सूचनाएँ व बैठकें' },
  services: { en: 'Resident services', hi: 'निवासी सेवाएँ' },
  website: { en: 'Using this website', hi: 'वेबसाइट का उपयोग' },
};

export const faqs: Faq[] = [
  {
    id: 'what-is-this',
    category: 'about',
    qEn: 'What can I find on this website?',
    qHi: 'इस वेबसाइट पर क्या मिलेगा?',
    aEn:
      'This is the single place for RWA notices and circulars, meeting agendas and minutes, committee information, emergency contacts, the resident guide, FAQs and updates about RWA activities. It is being built in phases as described in the project plan.',
    aHi:
      'यह आरडब्ल्यूए की सूचनाएँ और परिपत्र, बैठकों के एजेंडा व कार्यवृत्त, कार्यकारिणी की जानकारी, आपातकालीन नंबर, निवासी गाइड, सामान्य प्रश्न और आरडब्ल्यूए गतिविधियों की जानकारी के लिए एक ही स्थान है। इसे परियोजना योजना के अनुसार चरणों में तैयार किया जा रहा है।',
  },
  {
    id: 'publish-notice',
    category: 'notices',
    qEn: 'How do I get an RWA notice published on the website?',
    qHi: 'वेबसाइट पर आरडब्ल्यूए की सूचना कैसे प्रकाशित कराएँ?',
    aEn:
      'Hand over the approved notice (PDF or a clear scan) to the RWA office or the Web Admin. The Secretary or an authorised office-bearer should approve the content. Once received in publishable form, notices are normally uploaded within 24 hours.',
    aHi:
      'स्वीकृत सूचना (पीडीएफ या साफ स्कैन) आरडब्ल्यूए कार्यालय या वेब एडमिन को दें। सामग्री को सचिव या अधिकृत पदाधिकारी की मंजूरी मिलनी चाहिए। प्रकाशन योग्य रूप में मिलने के बाद सूचनाएँ सामान्यतः 24 घंटे के भीतर अपलोड कर दी जाती हैं।',
  },
  {
    id: 'read-minutes',
    category: 'notices',
    qEn: 'Where can I read past meeting minutes?',
    qHi: 'पुरानी बैठकों का विवरण कहाँ पढ़ सकता/सकती हूँ?',
    aEn:
      'Open the Meeting Minutes page from the main menu. Records are arranged year-wise and each entry includes the meeting date, agenda, minutes and an attendance summary. Sample records are currently on display.',
    aHi:
      'मुख्य मेनू से "बैठकों के विवरण" पृष्ठ खोलें। अभिलेख वर्ष के अनुसार रखे गए हैं और हर प्रविष्टि में बैठक की तारीख, एजेंडा, कार्यवृत्त और उपस्थिति सारांश होता है। इस समय नमूना अभिलेख प्रदर्शित हैं।',
  },
  {
    id: 'complaint-online',
    category: 'services',
    qEn: 'Can I register a complaint online right now?',
    qHi: 'क्या मैं अभी ऑनलाइन शिकायत दर्ज कर सकता/सकती हूँ?',
    aEn:
      'Not yet. Online complaint registration is part of Phase 2 of the project plan and is not live. Until then, please contact the RWA office for civic issues, or call 112 in an emergency.',
    aHi:
      'अभी नहीं। ऑनलाइन शिकायत दर्ज करना परियोजना योजना के चरण 2 का हिस्सा है और अभी शुरू नहीं हुआ है। तब तक नागरिक समस्याओं के लिए आरडब्ल्यूए कार्यालय से संपर्क करें, और आपात स्थिति में 112 पर कॉल करें।',
  },
  {
    id: 'book-facility',
    category: 'services',
    qEn: 'How do I book the community hall or grounds?',
    qHi: 'सामुदायिक भवन या मैदान कैसे बुक करें?',
    aEn:
      'Online facility booking is planned for Phase 2 and is not available yet. Rates and booking rules will be announced after RWA approval. No booking or payment is accepted through this website at present.',
    aHi:
      'ऑनलाइन सुविधा बुकिंग चरण 2 में प्रस्तावित है और अभी उपलब्ध नहीं है। दरें और बुकिंग नियम आरडब्ल्यूए की मंजूरी के बाद घोषित किए जाएँगे। इस समय इस वेबसाइट से कोई बुकिंग या भुगतान स्वीकार नहीं किया जाता।',
  },
  {
    id: 'maintenance-payment',
    category: 'services',
    qEn: 'Can I pay maintenance dues on this website?',
    qHi: 'क्या मैं इस वेबसाइट पर रखरखाव शुल्क भुगतान कर सकता/सकती हूँ?',
    aEn:
      'No. The website does not collect maintenance payments. Online payment is a future Phase 3 proposal only. For the current amount and the official payment channel, contact the RWA office or the Treasurer, and always collect a receipt.',
    aHi:
      'नहीं। यह वेबसाइट रखरखाव भुगतान नहीं लेती। ऑनलाइन भुगतान केवल भविष्य के चरण 3 का प्रस्ताव है। वर्तमान राशि और आधिकारिक भुगतान माध्यम के लिए आरडब्ल्यूए कार्यालय या कोषाध्यक्ष से संपर्क करें और हमेशा रसीद अवश्य लें।',
  },
  {
    id: 'privacy',
    category: 'website',
    qEn: 'Who can see my personal information?',
    qHi: 'मेरी व्यक्तिगत जानकारी कौन देख सकता है?',
    aEn:
      'Phase 1 does not collect or store residents’ personal information. If a contact form is connected later, it will send only the details you choose to submit to the RWA’s designated form inbox. Read the Privacy policy for details.',
    aHi:
      'चरण 1 में निवासियों की व्यक्तिगत जानकारी एकत्र या संग्रहीत नहीं की जाती। भविष्य में संपर्क फ़ॉर्म जोड़ने पर केवल आपके द्वारा भेजी गई जानकारी आरडब्ल्यूए के निर्धारित फ़ॉर्म इनबॉक्स तक पहुँचेगी। विवरण के लिए गोपनीयता नीति पढ़ें।',
  },
  {
    id: 'report-error',
    category: 'website',
    qEn: 'How do I report a mistake or outdated information?',
    qHi: 'गलत या पुरानी जानकारी की सूचना कैसे दें?',
    aEn:
      'Please inform the RWA office or the Web Admin with the page name and the correction needed. Verified corrections are normally made within a few working days.',
    aHi:
      'कृपया पृष्ठ का नाम और आवश्यक सुधार बताकर आरडब्ल्यूए कार्यालय या वेब एडमिन को सूचित करें। सत्यापित सुधार सामान्यतः कुछ कार्यदिवसों में कर दिए जाते हैं।',
  },
  {
    id: 'contribute',
    category: 'about',
    qEn: 'How can I contribute photos or volunteer?',
    qHi: 'मैं तस्वीरें कैसे दे सकता/सकती हूँ या स्वयंसेवा कैसे कर सकता/सकती हूँ?',
    aEn:
      'Share clear photographs of RWA events or development works with the RWA office. Photos of identifiable residents are published only with consent. Volunteers for content, Hindi translation, photography and website testing are always welcome.',
    aHi:
      'आरडब्ल्यूए के कार्यक्रमों या विकास कार्यों की साफ तस्वीरें आरडब्ल्यूए कार्यालय के साथ साझा करें। पहचान योग्य निवासियों की तस्वीरें केवल सहमति से प्रकाशित की जाती हैं। सामग्री, हिंदी अनुवाद, फोटोग्राफी और वेबसाइट परीक्षण के स्वयंसेवकों का सदैव स्वागत है।',
  },
  {
    id: 'hindi',
    category: 'website',
    qEn: 'Is the website available in Hindi?',
    qHi: 'क्या वेबसाइट हिंदी में उपलब्ध है?',
    aEn:
      'Yes. Use the हिं / EN switch in the header. Menus, page headings, key notices and FAQs are bilingual. Full translation of archived documents will be taken up in phases.',
    aHi:
      'हाँ। हेडर में हिं / EN स्विच का उपयोग करें। मेनू, पृष्ठ शीर्षक, प्रमुख सूचनाएँ और सामान्य प्रश्न द्विभाषी हैं। संग्रहित दस्तावेज़ों का पूर्ण अनुवाद चरणों में किया जाएगा।',
  },
  {
    id: 'cost',
    category: 'about',
    qEn: 'Who pays for the website?',
    qHi: 'वेबसाइट का खर्च कौन उठाता है?',
    aEn:
      'The website is designed to run on GitHub Pages at no hosting cost. An optional domain and email may cost up to about ₹3,000 per year as per the project plan, subject to RWA approval. There are no advertisements on this site.',
    aHi:
      'वेबसाइट को गिटहब पेजेज़ पर बिना होस्टिंग शुल्क के चलाने के लिए तैयार किया गया है। परियोजना योजना के अनुसार वैकल्पिक डोमेन और ईमेल पर प्रति वर्ष लगभग ₹3,000 तक का खर्च आ सकता है, जो आरडब्ल्यूए की मंजूरी पर निर्भर है। इस साइट पर कोई विज्ञापन नहीं है।',
  },
];

export interface Helpline {
  id: string;
  labelEn: string;
  labelHi: string;
  number: string;
  descEn: string;
  descHi: string;
  icon: string;
  tagEn?: string;
  tagHi?: string;
}

/**
 * Public national / Delhi helpline numbers. Re-verify before launch and whenever
 * a number is updated. Local RWA and neighbourhood numbers must be confirmed
 * by the RWA before being added below.
 */
export const helplines: Helpline[] = [
  {
    id: 'erss',
    labelEn: 'Emergency Response Support System',
    labelHi: 'आपातकालीन सहायता प्रणाली',
    number: '112',
    descEn: 'Single 24×7 number for police, fire and ambulance emergencies across India.',
    descHi: 'पुलिस, फायर और एम्बुलेंस आपात स्थिति के लिए भारत भर में एक ही 24×7 नंबर।',
    icon: 'shield',
    tagEn: 'All emergencies',
    tagHi: 'सभी आपात स्थितियाँ',
  },
  {
    id: 'police',
    labelEn: 'Police',
    labelHi: 'पुलिस',
    number: '100',
    descEn: 'Police control room for crime, law-and-order or safety emergencies.',
    descHi: 'अपराध, कानून-व्यवस्था या सुरक्षा से जुड़ी आपात स्थिति के लिए पुलिस कंट्रोल रूम।',
    icon: 'shield',
  },
  {
    id: 'fire',
    labelEn: 'Fire & Rescue',
    labelHi: 'फायर एवं बचाव',
    number: '101',
    descEn: 'Delhi Fire Service for fire, rescue and hazardous-material emergencies.',
    descHi: 'आग, बचाव और खतरनाक सामग्री से जुड़ी आपात स्थितियों के लिए दिल्ली फायर सर्विस।',
    icon: 'alert-triangle',
  },
  {
    id: 'ambulance',
    labelEn: 'Ambulance',
    labelHi: 'एम्बुलेंस',
    number: '102',
    descEn: 'Medical transport and ambulance assistance.',
    descHi: 'चिकित्सा परिवहन और एम्बुलेंस सहायता।',
    icon: 'heart',
  },
  {
    id: 'disaster',
    labelEn: 'Emergency / Disaster Response',
    labelHi: 'आपातकालीन / आपदा सहायता',
    number: '108',
    descEn: 'Medical, disaster and emergency response assistance.',
    descHi: 'चिकित्सा, आपदा और आपातकालीन सहायता।',
    icon: 'phone',
  },
  {
    id: 'women-delhi',
    labelEn: 'Women Helpline (Delhi)',
    labelHi: 'महिला हेल्पलाइन (दिल्ली)',
    number: '1091',
    descEn: '24×7 help for women in distress, operated by the Delhi Government.',
    descHi: 'दिल्ली सरकार द्वारा संचालित, संकट में महिलाओं के लिए 24×7 सहायता।',
    icon: 'heart',
  },
  {
    id: 'women-national',
    labelEn: 'Women Helpline (National)',
    labelHi: 'महिला हेल्पलाइन (राष्ट्रीय)',
    number: '181',
    descEn: 'National helpline for women facing violence or distress.',
    descHi: 'हिंसा या संकट का सामना कर रही महिलाओं के लिए राष्ट्रीय हेल्पलाइन।',
    icon: 'heart',
  },
  {
    id: 'childline',
    labelEn: 'Childline',
    labelHi: 'चाइल्डलाइन',
    number: '1098',
    descEn: '24×7 helpline for children in need of care and protection.',
    descHi: 'देखभाल और सुरक्षा की आवश्यकता वाले बच्चों के लिए 24×7 हेल्पलाइन।',
    icon: 'users',
  },
  {
    id: 'dm',
    labelEn: 'District Magistrate Control Room',
    labelHi: 'जिलाधिकारी कंट्रोल रूम',
    number: '1076',
    descEn: 'District-level emergency and grievance control room in Delhi.',
    descHi: 'दिल्ली में जिला स्तरीय आपातकालीन और शिकायत कंट्रोल रूम।',
    icon: 'building',
  },
  {
    id: 'power',
    labelEn: 'Electricity Complaint (Delhi)',
    labelHi: 'बिजली शिकायत (दिल्ली)',
    number: '1912',
    descEn: 'Power outage and electricity supply complaints in Delhi.',
    descHi: 'दिल्ली में बिजली गुल होने और आपूर्ति से जुड़ी शिकायतें।',
    icon: 'building',
  },
];

export interface LocalContact {
  id: string;
  labelEn: string;
  labelHi: string;
  descEn: string;
  descHi: string;
  icon: string;
}

/** Local numbers stay unpublished until verified by the RWA. */
export const localContacts: LocalContact[] = [
  {
    id: 'rwa',
    labelEn: 'RWA emergency contact',
    labelHi: 'आरडब्ल्यूए आपातकालीन संपर्क',
    descEn: 'Pocket-4, Sector G7/G8 — number to be confirmed by the RWA.',
    descHi: 'पॉकेट-4, सेक्टर जी7/जी8 — आरडब्ल्यूए द्वारा पुष्टि होना बाकी।',
    icon: 'users',
  },
  {
    id: 'police-station',
    labelEn: 'Narela Police Station',
    labelHi: 'नरेला थाना',
    descEn: 'Local police station direct number — pending verification.',
    descHi: 'स्थानीय थाने का सीधा नंबर — सत्यापन लंबित।',
    icon: 'shield',
  },
  {
    id: 'hospital',
    labelEn: 'Nearest government hospital',
    labelHi: 'निकटतम सरकारी अस्पताल',
    descEn: 'Local hospital and emergency desk number — pending verification.',
    descHi: 'स्थानीय अस्पताल और आपातकालीन डेस्क का नंबर — सत्यापन लंबित।',
    icon: 'heart',
  },
  {
    id: 'mcd',
    labelEn: 'MCD local office',
    labelHi: 'एमसीडी स्थानीय कार्यालय',
    descEn: 'Sanitation and civic complaints — local number pending verification.',
    descHi: 'सफाई और नागरिक शिकायतें — स्थानीय नंबर का सत्यापन लंबित।',
    icon: 'building',
  },
  {
    id: 'dda',
    labelEn: 'DDA office',
    labelHi: 'डीडीए कार्यालय',
    descEn: 'Flat, lease or property-related queries — local number pending verification.',
    descHi: 'फ्लैट, लीज या संपत्ति से जुड़े सवाल — स्थानीय नंबर का सत्यापन लंबित।',
    icon: 'home',
  },
];

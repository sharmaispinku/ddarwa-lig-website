export type GalleryCategory = 'events' | 'meetings' | 'works';

export const GALLERY_CATEGORIES: Record<GalleryCategory, { en: string; hi: string }> = {
  events: { en: 'Events & festivals', hi: 'आयोजन व त्योहार' },
  meetings: { en: 'Meetings', hi: 'बैठकें' },
  works: { en: 'Development works', hi: 'विकास कार्य' },
};

export interface GalleryItem {
  id: string;
  src: string;
  category: GalleryCategory;
  captionEn: string;
  captionHi: string;
  altEn: string;
  altHi: string;
}

/**
 * These are illustrated placeholders, not photographs of actual events.
 * Replace with real photos only after RWA approval and resident consent.
 */
export const galleryItems: GalleryItem[] = [
  {
    id: 'diwali-milan',
    src: 'gallery/diwali-milan.svg',
    category: 'events',
    captionEn: 'Diwali Milan — lights, diyas and neighbours together',
    captionHi: 'दीपावली मिलन — रोशनी, दीये और पड़ोसी एक साथ',
    altEn: 'Illustration of glowing diyas and marigold garlands for a Diwali Milan celebration.',
    altHi: 'दीपावली मिलन के लिए जलते दीयों और गेंदे के फूलों की सजावट का चित्र।',
  },
  {
    id: 'republic-day',
    src: 'gallery/republic-day.svg',
    category: 'events',
    captionEn: 'Republic Day — flag hoisting at the community park',
    captionHi: 'गणतंत्र दिवस — सामुदायिक पार्क में ध्वजारोहण',
    altEn: 'Illustration of the Indian tricolour flag flying above a community park.',
    altHi: 'सामुदायिक पार्क के ऊपर लहराते तिरंगे का चित्र।',
  },
  {
    id: 'health-camp',
    src: 'gallery/health-camp.svg',
    category: 'events',
    captionEn: 'Community health camp — free check-ups for residents',
    captionHi: 'सामुदायिक स्वास्थ्य शिविर — निवासियों के लिए निःशुल्क जाँच',
    altEn: 'Illustration of a health camp desk with a stethoscope and first-aid cross.',
    altHi: 'स्टेथोस्कोप और प्राथमिक चिकित्सा के निशान वाले स्वास्थ्य शिविर डेस्क का चित्र।',
  },
  {
    id: 'general-body',
    src: 'gallery/general-body.svg',
    category: 'meetings',
    captionEn: 'General Body Meeting — residents discussing RWA decisions',
    captionHi: 'महासभा — आरडब्ल्यूए के निर्णयों पर निवासियों की चर्चा',
    altEn: 'Illustration of residents seated in a community hall facing a speaker and a screen.',
    altHi: 'सामुदायिक भवन में बैठे निवासियों और वक्ता व स्क्रीन का चित्र।',
  },
  {
    id: 'committee-meeting',
    src: 'gallery/committee-meeting.svg',
    category: 'meetings',
    captionEn: 'Executive Committee meeting — reviewing works and accounts',
    captionHi: 'कार्यकारिणी बैठक — कार्यों और लेखों की समीक्षा',
    altEn: 'Illustration of committee members around a table with papers and a lamp.',
    altHi: 'मेज़ के चारों ओर कागज़ों और लैंप के साथ समिति सदस्यों का चित्र।',
  },
  {
    id: 'park-rejuvenation',
    src: 'gallery/park-rejuvenation.svg',
    category: 'works',
    captionEn: 'Park rejuvenation — new benches and plantation drive',
    captionHi: 'पार्क का नवीनीकरण — नई बेंच और पौधारोपण अभियान',
    altEn: 'Illustration of a neighbourhood park with trees, a bench and a walking path.',
    altHi: 'पेड़ों, बेंच और पगडंडी वाले मोहल्ले के पार्क का चित्र।',
  },
  {
    id: 'street-lighting',
    src: 'gallery/street-lighting.svg',
    category: 'works',
    captionEn: 'Street lighting — brighter internal lanes after repair',
    captionHi: 'स्ट्रीट लाइटिंग — मरम्मत के बाद रोशन आंतरिक गलियाँ',
    altEn: 'Illustration of a residential lane at dusk lit by warm street lights.',
    altHi: 'शाम के समय गर्म रोशनी वाली स्ट्रीट लाइटों से जगमगाती आवासीय गली का चित्र।',
  },
  {
    id: 'lift-upgrade',
    src: 'gallery/lift-upgrade.svg',
    category: 'works',
    captionEn: 'Lift maintenance — safer and smoother everyday travel',
    captionHi: 'लिफ्ट रखरखाव — सुरक्षित और सुगम रोज़मर्रा की आवाजाही',
    altEn: 'Illustration of an apartment block with a lift and maintenance tools.',
    altHi: 'लिफ्ट और रखरखाव के औज़ारों वाले अपार्टमेंट ब्लॉक का चित्र।',
  },
];

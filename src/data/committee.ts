export interface CommitteeRole {
  id: string;
  roleEn: string;
  roleHi: string;
  descEn: string;
  descHi: string;
  icon: string;
  seats?: string;
}

/**
 * Role descriptions are provisional and based on the project plan.
 * Replace with the RWA's approved committee list, names, photos and consent.
 */
export const committeeRoles: CommitteeRole[] = [
  {
    id: 'president',
    roleEn: 'President',
    roleHi: 'अध्यक्ष',
    descEn:
      'Convenes committee and general body meetings and represents the RWA before DDA and local authorities.',
    descHi:
      'समिति और महासभा की बैठकें बुलाते हैं तथा डीडीए और स्थानीय प्राधिकरणों के समक्ष आरडब्ल्यूए का प्रतिनिधित्व करते हैं।',
    icon: 'shield',
  },
  {
    id: 'vice-president',
    roleEn: 'Vice-President',
    roleHi: 'उपाध्यक्ष',
    descEn:
      'Supports the President, coordinates sub-committees and steps in to chair meetings when required.',
    descHi:
      'अध्यक्ष का सहयोग करते हैं, उप-समितियों का समन्वय करते हैं और आवश्यकता होने पर बैठकों की अध्यक्षता करते हैं।',
    icon: 'users',
  },
  {
    id: 'general-secretary',
    roleEn: 'General Secretary',
    roleHi: 'महासचिव',
    descEn:
      'Handles correspondence, maintains records and publishes approved notices, agendas and minutes.',
    descHi:
      'पत्राचार संभालते हैं, अभिलेख रखते हैं और स्वीकृत सूचनाएँ, एजेंडा व कार्यवृत्त प्रकाशित करते हैं।',
    icon: 'file-text',
  },
  {
    id: 'treasurer',
    roleEn: 'Treasurer',
    roleHi: 'कोषाध्यक्ष',
    descEn:
      'Maintains the accounts, issues receipts and presents financial summaries to the committee and general body.',
    descHi:
      'लेखा-जोखा रखते हैं, रसीदें जारी करते हैं और समिति व महासभा के समक्ष वित्तीय सारांश प्रस्तुत करते हैं।',
    icon: 'book-open',
  },
  {
    id: 'joint-secretary',
    roleEn: 'Joint Secretary',
    roleHi: 'संयुक्त सचिव',
    descEn:
      'Assists the Secretary and coordinates resident communication, events and volunteer activities.',
    descHi:
      'सचिव की सहायता करते हैं और निवासियों से संवाद, कार्यक्रमों तथा स्वयंसेवी गतिविधियों का समन्वय करते हैं।',
    icon: 'megaphone',
  },
  {
    id: 'executive-members',
    roleEn: 'Executive Members',
    roleHi: 'कार्यकारिणी सदस्य',
    descEn:
      'Represent residents from all blocks, bring local issues to the committee and help run events and sub-committees.',
    descHi:
      'सभी ब्लॉकों के निवासियों का प्रतिनिधित्व करते हैं, स्थानीय समस्याएँ समिति तक लाते हैं और कार्यक्रमों व उप-समितियों में सहयोग करते हैं।',
    icon: 'heart',
    seats: 'Number of seats as per RWA constitution',
  },
];

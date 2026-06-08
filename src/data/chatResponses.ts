interface QA {
  keywords: string[];
  answer: string;
}

export const CHAT_QA: QA[] = [
  { keywords: ['gold', 'rate', 'price', 'today', 'kitna', 'bhav'],
    answer: 'Today\'s rates:\n• 24K Gold: ₹7,850/gram\n• 22K Gold: ₹7,190/gram\n• 18K Gold: ₹5,875/gram\n• 999 Silver: ₹98/gram\n\nRates are updated daily. Please call us at 98190 45940 for the most current rates.' },
  { keywords: ['silver', 'chandi'],
    answer: 'Today\'s 999 Silver rate is approximately ₹98/gram. We have a beautiful collection of silver puja items, coins, and idols. Visit us or call 98190 45940!' },
  { keywords: ['scheme', '11+1', 'saving', 'monthly', 'plan', 'bachat'],
    answer: 'Our 11+1 Gold Scheme:\n• Pay a fixed monthly amount (₹2,000–₹25,000)\n• After 11 months, the 12th month is FREE from us!\n• Use the total amount to buy jewellery from our store\n\nIt\'s a great way to save for weddings or festivals. Call us to enroll!' },
  { keywords: ['making', 'charge', 'wastage', 'labour'],
    answer: 'Our making charges vary by design:\n• Simple chains/bangles: 8-12%\n• Studded/antique designs: 12-18%\n• Bridal sets: 10-15%\n\nWe offer competitive rates with no hidden charges. All charges are discussed upfront before purchase.' },
  { keywords: ['time', 'hour', 'open', 'close', 'timing', 'kab'],
    answer: 'Our store hours:\n• Tuesday to Sunday: 9:30 AM – 10:00 PM\n• Monday: Closed\n\nWe\'re located at Shop No 3, Opp. Patel Apartments, Near Hari Masjid, Jarimeri, Kurla West, Mumbai 400070.' },
  { keywords: ['address', 'location', 'where', 'kahan', 'direction'],
    answer: 'We\'re located at:\nShop No 3, Opp. Patel Apartments, Near Hari Masjid, Jarimeri, Kurla West, Mumbai 400070\n\nLandmark: Near Hari Masjid\nClick "Get Directions" on our map section for navigation!' },
  { keywords: ['bridal', 'wedding', 'shaadi', 'necklace', 'set'],
    answer: 'We have an exquisite bridal collection including:\n• Heavy necklace sets\n• Choker sets\n• Bangles & kadas\n• Maang tikka & jhumkas\n• Complete bridal packages\n\nVisit us for a personalized bridal consultation!' },
  { keywords: ['return', 'exchange', 'refund', 'policy', 'wapas'],
    answer: 'Our exchange policy:\n• Gold jewellery can be exchanged anytime at current gold rate\n• Only making charges are deducted\n• Old gold accepted with proper billing\n• No exchange on silver items\n\nPlease bring your original bill for exchange.' },
  { keywords: ['hallmark', 'purity', 'pure', 'bis', 'carat', 'karat'],
    answer: 'All our gold jewellery is BIS Hallmarked, guaranteeing purity:\n• 24K = 999 purity\n• 22K = 916 purity\n• 18K = 750 purity\n\nWe provide hallmark certificates with every purchase.' },
  { keywords: ['contact', 'call', 'phone', 'number', 'whatsapp'],
    answer: 'You can reach us at:\n📞 Phone: 98190 45940\n🕐 Hours: Tue-Sun, 9:30 AM – 10:00 PM\n📍 Shop No 3, Opp. Patel Apartments, Kurla West, Mumbai 400070' },
  { keywords: ['coin', 'biscuit', 'invest'],
    answer: 'We offer gold coins and biscuits in various weights:\n• 1 gram, 2 gram, 5 gram, 10 gram, 20 gram\n• 24K purity with BIS Hallmark\n• Certificate included\n\nGreat for gifting and investment!' },
  { keywords: ['hi', 'hello', 'hey', 'namaste', 'help'],
    answer: 'Namaste! 🙏 Welcome to New Prakash Jewellers.\n\nI can help you with:\n• Today\'s gold & silver rates\n• Our 11+1 gold saving scheme\n• Collections & making charges\n• Store timings & directions\n• Exchange & return policies\n\nWhat would you like to know?' },
];

export const DEFAULT_RESPONSE = 'Thank you for your query! For detailed information, please call us at 98190 45940 or visit our store at Kurla West, Mumbai. Our team will be happy to assist you! 🙏';

export function findAnswer(input: string): string {
  const lower = input.toLowerCase();
  for (const qa of CHAT_QA) {
    if (qa.keywords.some(k => lower.includes(k))) return qa.answer;
  }
  return DEFAULT_RESPONSE;
}

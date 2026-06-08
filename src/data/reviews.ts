export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
  source: 'google' | 'justdial';
  verified: boolean;
}

export const REVIEWS: Review[] = [
  { id: 1, name: 'Priya Sharma', rating: 5, text: 'Bought my wedding set from here. The designs are absolutely stunning and the making charges are very reasonable. The staff is extremely helpful and patient.', date: '2026-03-15', source: 'google', verified: true },
  { id: 2, name: 'Rahul Patel', rating: 5, text: 'Trustworthy jeweller in Kurla. Been buying gold from them for over 10 years. Always pure quality and fair pricing. Highly recommended!', date: '2026-01-22', source: 'justdial', verified: true },
  { id: 3, name: 'Anjali Deshmukh', rating: 4, text: 'Great collection of daily wear gold jewellery. I found the perfect mangalsutra here. The 11+1 gold scheme is a wonderful savings option.', date: '2025-11-08', source: 'google', verified: true },
  { id: 4, name: 'Suresh Joshi', rating: 5, text: 'Excellent silver puja items collection. Bought Ganpati idol and silver thali for Diwali. Very fine craftsmanship at reasonable rates.', date: '2025-10-18', source: 'justdial', verified: true },
  { id: 5, name: 'Meena Kulkarni', rating: 5, text: 'My family has been shopping here for generations. The trust and quality they offer is unmatched in the area. Best jeweller in Kurla West!', date: '2026-02-05', source: 'google', verified: true },
  { id: 6, name: 'Vikram Singh', rating: 4, text: 'Good variety of gold chains and rings for men. Prices are competitive and they explain the making charges transparently. Will visit again.', date: '2025-12-12', source: 'justdial', verified: true },
  { id: 7, name: 'Sneha Naik', rating: 5, text: 'The bridal collection is gorgeous! They helped me customize my necklace set exactly how I wanted. Made my wedding shopping so easy and enjoyable.', date: '2026-04-20', source: 'google', verified: true },
  { id: 8, name: 'Arun Gupta', rating: 4, text: 'Reliable place for gold investment. Their gold scheme is genuine and I got my bonus month jewelry on time. Staff is very cooperative.', date: '2025-09-30', source: 'justdial', verified: true },
];

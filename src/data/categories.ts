import { Category } from '@/types/emergency';

export const categories: Category[] = [
  {
    id: 'personal',
    name: 'Personal & Devices',
    description: 'Lost phones, stolen wallets, missing IDs, lost keys',
    iconName: 'Smartphone',
    color: 'stone',
  },
  {
    id: 'money',
    name: 'Money & Banking',
    description: 'Stolen credit cards, unauthorized transactions, UPI scams',
    iconName: 'CreditCard',
    color: 'emerald',
  },
  {
    id: 'digital',
    name: 'Digital Security',
    description: 'Hacked accounts, compromised emails, stolen laptops',
    iconName: 'ShieldAlert',
    color: 'amber',
  },
  {
    id: 'travel',
    name: 'Travel & Flights',
    description: 'Missed flights, lost baggage, lost passports abroad',
    iconName: 'Plane',
    color: 'sky',
  },
  {
    id: 'documents',
    name: 'Identity & Docs',
    description: 'Expired passports, lost driver licenses, missing paper IDs',
    iconName: 'FileText',
    color: 'indigo',
  },
  {
    id: 'vehicle',
    name: 'Vehicle & Road',
    description: 'Car accidents, road breakdowns, locked keys inside',
    iconName: 'Car',
    color: 'rose',
  },
];

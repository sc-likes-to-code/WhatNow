import { EmergencyScenario } from '@/types/emergency';

export const atmCardRetainedScenario: EmergencyScenario = {
  id: 'atm-card-retained',
  slug: 'atm-card-retained',
  title: 'My card was swallowed / retained by an ATM',
  shortDescription: 'Block card immediately, inspect ATM card slot for skimming devices, and notify issuing bank.',
  reassuringMessage: 'ATMs retain cards due to timeouts or mechanical errors. Temporarily blocking your card via banking app prevents misuse while you retrieve or replace it.',
  category: 'money',
  severity: 'high',
  iconName: 'CreditCard',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'block-card-app-atm',
      title: 'Block card immediately via Mobile Banking App',
      description: 'Open your bank mobile app and toggle "Block Card" or "Lock Card" right at the ATM terminal.',
      whyItMatters: 'If the card was captured by a criminal "card trap" overlay device, blocking it stops them from retrieving it after you walk away.',
      priority: 1,
    },
    {
      id: 'inspect-atm-slot',
      title: 'Inspect ATM card slot for physical skimming traps',
      description: 'Check if the card slot has a loose plastic overlay or hidden camera above the PIN keypad.',
      whyItMatters: 'Helps determine whether it was a genuine machine fault or a criminal skimming trap.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not accept help from strangers standing nearby who offer to "help enter your PIN again to release the card".',
    'Do not leave the ATM area before blocking your card on your phone.',
  ],

  next30Minutes: [
    {
      id: 'call-atm-guard-bank',
      title: 'Call bank helpline displayed on ATM screen',
      description: 'Call the official customer service number printed on the machine or screen and note ATM Terminal ID.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'visit-holding-branch',
      title: 'Visit branch managing the ATM with ID proof',
      description: 'If the ATM belongs to your bank branch, visit during business hours with government ID to claim your card.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'order-fresh-card-atm',
      title: 'Order replacement card if swallowed by third-party bank ATM',
      description: 'Third-party banks destroy swallowed cards for security; request a new card from your bank.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'atm-terminal-id', item: 'ATM Terminal ID Number & Address', reason: 'Printed on ATM screen or receipt.' },
  ],

  officialActions: [
    {
      id: 'rbi-atm-guidelines',
      title: 'Banking Ombudsman ATM Card Retrieval Rules',
      description: 'Official rules on bank responsibilities for swallowed cards.',
      destinationName: 'Banking Ombudsman Portal',
      url: 'https://cms.rbi.org.in',
      verifiedDate: '2026-08-01',
      sourceName: 'Reserve Bank of India',
    },
  ],

  commonlyForgotten: [
    { id: 'note-cash-dispensed', title: 'Check if bank account was debited without cash delivery', description: 'File an immediate ATM cash failed debit dispute if account balance dropped.', priority: 1 },
  ],

  commonMistakes: [
    'Leaving the ATM without blocking the card online.',
  ],

  relatedEmergencies: [
    { slug: 'card-cloned', title: 'My card was cloned', reason: 'If ATM skimming trap was detected.', severity: 'critical' },
  ],

  sources: [
    { name: 'RBI Banking Guidelines - Failed ATM Transactions', url: 'https://rbi.org.in' },
  ],
};

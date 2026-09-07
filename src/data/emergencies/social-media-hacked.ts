import { EmergencyScenario } from '@/types/emergency';

export const socialMediaHackedScenario: EmergencyScenario = {
  id: 'social-media-hacked',
  slug: 'social-media-hacked',
  title: 'My social media account was hacked (Instagram/Facebook/X/LinkedIn)',
  shortDescription: 'Secure your hacked social account, warn contacts against imposter money scams, and initiate platform identity recovery.',
  reassuringMessage: 'Social media account takeovers are automated by bots that message your contacts asking for money. Immediate warning to contacts and platform recovery will contain the damage.',
  category: 'digital',
  severity: 'high',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-20',

  questions: [
    {
      id: 'platform-type',
      question: 'Which platform was hacked?',
      subtitle: 'Each network provides a specialized hacked account recovery portal.',
      choices: [
        { id: 'instagram', label: 'Instagram / Facebook (Meta)', note: 'Go to instagram.com/hacked or facebook.com/hacked.' },
        { id: 'x-twitter', label: 'X (formerly Twitter)', note: 'Submit compromised account ticket to help.twitter.com.' },
        { id: 'linkedin', label: 'LinkedIn', note: 'Use identity verification workflow at linkedin.com/help.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'warn-friends-contacts',
      title: 'Warn friends & family immediately via secondary channels',
      description: 'Post a warning on another platform or group chat telling contacts NOT to send money or click links from your hacked account.',
      whyItMatters: 'Hackers post urgent stories ("Emergency investment opportunity" or "I need $500 for medical bill") to scam your followers.',
      priority: 1,
    },
    {
      id: 'initiate-platform-hacked-recovery',
      title: 'Submit official recovery request (Video Selfie / Photo ID)',
      description: 'Use the official platform recovery page (e.g. instagram.com/hacked) to request identity verification via video selfie or ID upload.',
      whyItMatters: "Overrides the hacker's changed email and phone number.",
      priority: 2,
    },
  ],

  warnings: [
    'Do not pay money or crypto to Instagram "recovery hackers" in DMs—they are scammers.',
    'Do not click links sent by the hacker offering to "sell your account back".',
  ],

  next30Minutes: [
    {
      id: 'check-linked-meta-accounts',
      title: 'Check linked Facebook / WhatsApp / Meta Business Manager accounts',
      description: 'Unlink compromised accounts to prevent hackers from running unauthorized ad campaigns on your credit card.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'revoke-connected-apps',
      title: 'Revoke authorized third-party apps',
      description: 'Log into security settings and remove connected third-party OAuth permissions.',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'enable-hardware-2fa',
      title: 'Set up hardware key or authenticator app 2FA',
      description: 'Ensure your recovered account uses robust 2FA instead of SMS OTP.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'original-email', item: 'Original Account Email & Username', reason: 'Needed to prove original registration ownership.' },
  ],

  officialActions: [
    {
      id: 'instagram-hacked-portal',
      title: 'Instagram Hacked Account Recovery Portal',
      description: 'Official Meta portal for compromised Instagram accounts.',
      destinationName: 'Instagram Hacked Portal',
      url: 'https://www.instagram.com/hacked',
      verifiedDate: '2026-08-01',
      sourceName: 'Meta Platforms Inc.',
    },
    {
      id: 'facebook-hacked-portal',
      title: 'Facebook Hacked Account Recovery Portal',
      description: 'Official Meta portal for compromised Facebook accounts.',
      destinationName: 'Facebook Hacked Portal',
      url: 'https://www.facebook.com/hacked',
      verifiedDate: '2026-08-01',
      sourceName: 'Meta Platforms Inc.',
    },
  ],

  commonlyForgotten: [
    { id: 'ad-account-cards', title: 'Remove stored payment cards from Business Ad Manager', description: 'Prevent hackers from charging credit cards for ad campaigns.', priority: 1 },
  ],

  commonMistakes: [
    'Paying crypto to unauthorized Instagram "account recovery services".',
  ],

  relatedEmergencies: [
    { slug: 'account-hacked', title: 'My account was hacked', reason: 'General account security.', severity: 'critical' },
    { slug: 'whatsapp-hacked', title: 'WhatsApp account hacked', reason: 'If messaging apps were also compromised.', severity: 'critical' },
  ],

  sources: [
    { name: 'Meta Help Center - Hacked Instagram Account', url: 'https://help.instagram.com' },
  ],
};

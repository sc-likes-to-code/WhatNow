import { EmergencyScenario } from '@/types/emergency';

export const whatsappHackedScenario: EmergencyScenario = {
  id: 'whatsapp-hacked',
  slug: 'whatsapp-hacked',
  title: 'My WhatsApp account was hacked',
  shortDescription: 'Re-verify your phone number, log out intruder sessions, enable 2-step verification, and warn contacts.',
  reassuringMessage: 'WhatsApp can be recovered quickly by entering your phone number to request a fresh 6-digit SMS code.',
  category: 'digital',
  severity: 'high',
  iconName: 'ShieldAlert',
  lastVerified: '2026-08-18',

  questions: [
    {
      id: 'sms-access',
      question: 'Do you still have your mobile phone number active to receive SMS?',
      choices: [
        { id: 'yes-sms', label: 'Yes, I have SMS access', note: 'Re-register WhatsApp now to log out intruder!' },
        { id: 'no-sms', label: 'No, SIM was swapped / phone lost', note: 'Deactivate WhatsApp via email support.' },
      ],
    },
  ],

  immediateActions: [
    {
      id: 'reregister-whatsapp',
      title: 'Re-register WhatsApp with your phone number immediately',
      description: 'Open WhatsApp > Enter your phone number > Enter 6-digit SMS code received.',
      whyItMatters: 'Entering the valid SMS verification code automatically logs out the hacker from their device.',
      priority: 1,
    },
    {
      id: 'enable-two-step-pin',
      title: 'Set up 6-digit Two-Step Verification PIN',
      description: 'Go to Settings > Account > Two-Step Verification > Enable and enter a secret 6-digit PIN.',
      priority: 2,
    },
    {
      id: 'log-out-linked-devices',
      title: 'Log out of all Linked Web/Desktop Devices',
      description: 'Go to Settings > Linked Devices > Tap each active browser session > Log Out.',
      priority: 3,
    },
  ],

  warnings: [
    "NEVER share a 6-digit WhatsApp SMS registration code with anyone—even a friend messaging you.",
  ],

  next30Minutes: [
    {
      id: 'warn-whatsapp-groups',
      title: 'Post alert on social media or SMS to contacts',
      description: 'Inform friends that your WhatsApp was temporarily compromised so they ignore urgent money requests.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'contact-whatsapp-support',
      title: 'Email WhatsApp support if locked by hacker PIN',
      description: 'If hacker enabled a 2-step PIN, email support@whatsapp.com with subject "Lost/Stolen: Please deactivate my account".',
      priority: 1,
    },
  ],

  next7Days: [
    {
      id: 'backup-chats-encrypted',
      title: 'Enable End-to-End Encrypted Chat Backups',
      description: 'Go to Chats > Chat Backup > End-to-End Encrypted Backup > Enable.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'phone-number-full', item: 'Full Mobile Phone Number with Country Code', reason: 'Used for WhatsApp account verification.' },
  ],

  officialActions: [
    {
      id: 'whatsapp-stolen-accounts',
      title: 'WhatsApp Official Stolen Accounts Guide',
      description: 'Official procedure to recover hijacked WhatsApp profiles.',
      destinationName: 'WhatsApp Security Portal',
      url: 'https://faq.whatsapp.com/1131652977717250',
      verifiedDate: '2026-08-01',
      sourceName: 'Meta / WhatsApp',
    },
  ],

  commonlyForgotten: [
    {
      id: 'check-voicemail-pin',
      title: 'Change your cellular voicemail PIN',
      description: 'Hackers use default voicemail PINs to intercept verification calls.',
      priority: 1,
    },
  ],

  commonMistakes: [
    'Sending the 6-digit SMS code to a contact claiming they sent it by mistake.',
  ],

  relatedEmergencies: [
    { slug: 'account-hacked', title: 'My account was hacked', reason: 'If social media was affected.', severity: 'high' },
    { slug: 'sim-swap-compromised', title: 'I think I am a victim of SIM swap fraud', reason: 'If SIM lost signal.', severity: 'critical' },
  ],

  sources: [
    { name: 'WhatsApp Official Help Center', url: 'https://faq.whatsapp.com' },
  ],
};

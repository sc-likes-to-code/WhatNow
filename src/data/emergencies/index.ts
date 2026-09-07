import { EmergencyScenario, CategoryId } from '@/types/emergency';
import { phoneLostScenario } from './phone-lost';
import { cardStolenScenario } from './card-stolen';
import { accountHackedScenario } from './account-hacked';
import { emailCompromisedScenario } from './email-compromised';
import { laptopStolenScenario } from './laptop-stolen';
import { unauthorizedTransactionScenario } from './unauthorized-transaction';
import { upiScamScenario } from './upi-scam';
import { wrongUpiTransferScenario } from './wrong-upi-transfer';
import { passportLostScenario } from './passport-lost';
import { lostBaggageScenario } from './lost-baggage';
import { missedFlightScenario } from './missed-flight';
import { documentLostScenario } from './document-lost';
import { passportExpiredScenario } from './passport-expired';
import { drivingLicenceExpiredScenario } from './driving-licence-expired';
import { carAccidentScenario } from './car-accident';
import { cardClonedScenario } from './card-cloned';
import { bankAccountCompromisedScenario } from './bank-account-compromised';
import { simSwapCompromisedScenario } from './sim-swap-compromised';
import { whatsappHackedScenario } from './whatsapp-hacked';
import { flightCancelledScenario } from './flight-cancelled';
import { flatTyreScenario } from './flat-tyre';
import { lockedKeysInsideScenario } from './locked-keys-inside';

// Newly Added Granular Scenarios (28)
import { passportStolenScenario } from './passport-stolen';
import { nationalIdLostScenario } from './national-id-lost';
import { driverLicenceLostScenario } from './driver-licence-lost';
import { birthCertificateLostScenario } from './birth-certificate-lost';
import { phoneStolenScenario } from './phone-stolen';
import { walletLostScenario } from './wallet-lost';
import { walletStolenScenario } from './wallet-stolen';
import { houseKeysLostScenario } from './house-keys-lost';
import { deviceLeftTravelScenario } from './device-left-travel';
import { dataBreachPersonalScenario } from './data-breach-personal';
import { phishingLinkClickedScenario } from './phishing-link-clicked';
import { socialMediaHackedScenario } from './social-media-hacked';
import { cloudStorageExposedScenario } from './cloud-storage-exposed';
import { authenticatorLostScenario } from './authenticator-lost';
import { onlineShoppingScamScenario } from './online-shopping-scam';
import { atmCardRetainedScenario } from './atm-card-retained';
import { cryptoWalletDrainedScenario } from './crypto-wallet-drained';
import { investmentScamScenario } from './investment-scam';
import { passportLostAbroadScenario } from './passport-lost-abroad';
import { luggageStolenScenario } from './luggage-stolen';
import { missedTrainScenario } from './missed-train';
import { strandedAirportScenario } from './stranded-airport';
import { carBreakdownScenario } from './car-breakdown';
import { deadCarBatteryScenario } from './dead-car-battery';
import { hitAndRunScenario } from './hit-and-run';
import { vehicleStolenScenario } from './vehicle-stolen';
import { homeBurglaryScenario } from './home-burglary';
import { waterLeakEmergencyScenario } from './water-leak-emergency';
import { impersonationScamScenario } from './impersonation-scam';
import { cardLostScenario } from './card-lost';

export const allEmergencies: EmergencyScenario[] = [
  phoneLostScenario,
  phoneStolenScenario,
  cardLostScenario,
  cardStolenScenario,
  cardClonedScenario,
  walletLostScenario,
  walletStolenScenario,
  accountHackedScenario,
  emailCompromisedScenario,
  socialMediaHackedScenario,
  whatsappHackedScenario,
  simSwapCompromisedScenario,
  dataBreachPersonalScenario,
  cloudStorageExposedScenario,
  phishingLinkClickedScenario,
  authenticatorLostScenario,
  laptopStolenScenario,
  unauthorizedTransactionScenario,
  bankAccountCompromisedScenario,
  upiScamScenario,
  wrongUpiTransferScenario,
  onlineShoppingScamScenario,
  atmCardRetainedScenario,
  cryptoWalletDrainedScenario,
  investmentScamScenario,
  impersonationScamScenario,
  passportLostScenario,
  passportStolenScenario,
  passportLostAbroadScenario,
  passportExpiredScenario,
  nationalIdLostScenario,
  driverLicenceLostScenario,
  drivingLicenceExpiredScenario,
  birthCertificateLostScenario,
  documentLostScenario,
  lostBaggageScenario,
  luggageStolenScenario,
  deviceLeftTravelScenario,
  missedFlightScenario,
  flightCancelledScenario,
  missedTrainScenario,
  strandedAirportScenario,
  carAccidentScenario,
  carBreakdownScenario,
  flatTyreScenario,
  deadCarBatteryScenario,
  lockedKeysInsideScenario,
  houseKeysLostScenario,
  hitAndRunScenario,
  vehicleStolenScenario,
  homeBurglaryScenario,
  waterLeakEmergencyScenario,
];

export function getEmergencyBySlug(slug: string): EmergencyScenario | undefined {
  return allEmergencies.find((e) => e.slug === slug);
}

export function getEmergenciesByCategory(categoryId: CategoryId): EmergencyScenario[] {
  return allEmergencies.filter((e) => e.category === categoryId);
}

export function searchEmergencies(query: string): EmergencyScenario[] {
  if (!query || query.trim() === '') return allEmergencies;
  const q = query.toLowerCase().trim();
  const tokens = q.split(/\s+/).filter(Boolean);

  const GENERIC_STOP_WORDS = new Set([
    'left', 'beside', 'vending', 'machine', 'umbrella', 'bottle', 'blue', 'green', 'red',
    'black', 'white', 'small', 'large', 'table', 'chair', 'floor', 'room', 'park', 'bench',
    'think', 'someone', 'copied', 'took', 'happened', 'something'
  ]);

  const scored = allEmergencies.map((e) => {
    let score = 0;
    const title = e.title.toLowerCase();
    const desc = e.shortDescription.toLowerCase();

    // Exact phrase matches
    if (title.includes(q)) score += 12;
    if (desc.includes(q)) score += 6;

    // Token-based matching across title & description
    tokens.forEach((t) => {
      if (t.length > 2 && !GENERIC_STOP_WORDS.has(t)) {
        if (title.includes(t)) score += 3;
        if (desc.includes(t)) score += 1;
      }
    });

    return { scenario: e, score };
  });

  const matching = scored
    .filter((s) => s.score >= 3)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.scenario);

  return matching;
}

export function getCommonEmergencies(): EmergencyScenario[] {
  return [
    phoneLostScenario,
    cardStolenScenario,
    accountHackedScenario,
    passportLostScenario,
    dataBreachPersonalScenario,
    upiScamScenario,
    carAccidentScenario,
    walletStolenScenario,
  ];
}

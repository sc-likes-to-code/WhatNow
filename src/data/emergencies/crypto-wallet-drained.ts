import { EmergencyScenario } from '@/types/emergency';

export const cryptoWalletDrainedScenario: EmergencyScenario = {
  id: 'crypto-wallet-drained',
  slug: 'crypto-wallet-drained',
  title: 'My crypto wallet was drained / private key compromised',
  shortDescription: 'Revoke smart contract approvals immediately, abandon compromised seed phrase, isolate remaining assets, and trace blockchain transactions.',
  reassuringMessage: 'A drained wallet indicates compromised private keys or malicious contract allowances. Revoking active approvals stops further automated draining.',
  category: 'money',
  severity: 'critical',
  iconName: 'CreditCard',
  lastVerified: '2026-08-20',

  questions: [],

  immediateActions: [
    {
      id: 'revoke-contract-approvals',
      title: 'Revoke all smart contract token allowances immediately',
      description: 'Use Revoke.cash or Etherscan Token Approval Checker to revoke all active ERC20/NFT token permissions.',
      whyItMatters: 'Malicious phishing contracts use active unlimited approvals to drain tokens automatically.',
      officialLink: { label: 'Revoke.cash Official Portal', url: 'https://revoke.cash', isOfficialSource: true },
      priority: 1,
    },
    {
      id: 'abandon-seed-phrase',
      title: 'Abandon compromised wallet address & seed phrase',
      description: 'Never deposit funds into this seed phrase again. Create a completely fresh wallet on a clean device.',
      whyItMatters: 'Once a 12/24-word seed phrase is leaked, sweeping bots monitor the address continuously.',
      priority: 2,
    },
  ],

  warnings: [
    'Do not pay "crypto recovery experts" in Twitter DMs or Telegram—they are follow-up scammers.',
    'Do not enter your seed phrase into any website claiming to "synchronize" or "restore" your wallet.',
  ],

  next30Minutes: [
    {
      id: 'transfer-unaffected-tokens',
      title: 'Transfer remaining unaffected assets to a new clean wallet',
      description: 'Move uncompromised tokens on other blockchains to a newly generated hardware wallet address.',
      priority: 1,
    },
  ],

  next24Hours: [
    {
      id: 'document-tx-hashes',
      title: 'Document thief wallet address & transaction hashes',
      description: 'Copy all Etherscan/BscScan tx hashes, recipient wallet addresses, and exchange deposit addresses.',
      priority: 1,
    },
    {
      id: 'file-cybercrime-crypto',
      title: 'File official cybercrime complaint with tx hash details',
      description: 'Submit a report to national cybercrime authorities for blockchain tracking.',
      priority: 2,
    },
  ],

  next7Days: [
    {
      id: 'notify-centralized-exchange',
      title: 'Notify destination CEX compliance (Binance/Coinbase/Kraken)',
      description: 'If stolen funds reached a centralized exchange deposit address, submit law enforcement freeze requests.',
      priority: 1,
    },
  ],

  requiredInformation: [
    { id: 'tx-hash', item: 'Blockchain Transaction Hash (TxHash)', reason: 'Immutable proof of transaction on public ledger.' },
  ],

  officialActions: [
    {
      id: 'revoke-cash',
      title: 'Revoke.cash Allowance Revocation Tool',
      description: 'Inspect and revoke smart contract allowances across EVM blockchains.',
      destinationName: 'Revoke.cash Official Portal',
      url: 'https://revoke.cash',
      verifiedDate: '2026-08-01',
      sourceName: 'Revoke.cash',
    },
  ],

  commonlyForgotten: [
    { id: 'disconnect-walletconnect', title: 'Disconnect active WalletConnect browser sessions', description: 'Remove connected dApp sessions in MetaMask/Trust Wallet settings.', priority: 1 },
  ],

  commonMistakes: [
    'Depositing ETH/BNB gas money back into a compromised wallet, which is instantly stolen by sweeper bots.',
  ],

  relatedEmergencies: [
    { slug: 'scammed-online', title: 'I think I was scammed online', reason: 'Phishing signature scam guidance.', severity: 'critical' },
  ],

  sources: [
    { name: 'Ethereum Foundation - Web3 Security Best Practices', url: 'https://ethereum.org' },
  ],
};

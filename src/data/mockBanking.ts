import {
  BankAccount,
  CardDetails,
  DataBundleOption,
  NotificationItem,
  PaymentItem,
  Transaction,
} from '../types/banking';

export const INITIAL_ACCOUNTS: BankAccount[] = [
  {
    id: 'acc-student',
    name: 'GCB Student Current Account',
    shortName: 'GCB Student Current Acc…',
    maskedNumber: '•••• 2048',
    fullNumber: '1041 1800 4592 2048',
    branch: 'Legon Campus Branch',
    balance: 2480.5,
    currency: 'GHS',
    accountType: 'Current',
  },
  {
    id: 'acc-savings',
    name: 'GCB Save & Grow Account',
    shortName: 'GCB Save & Grow Acc…',
    maskedNumber: '•••• 8812',
    fullNumber: '1041 1800 9103 8812',
    branch: 'Accra High Street',
    balance: 5120.0,
    currency: 'GHS',
    accountType: 'Savings',
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Airtime top-up',
    subtitle: '27 Nov',
    date: '27 Nov 2026',
    amount: 10.0,
    type: 'debit',
    status: 'Successful',
    reference: 'GCB-48213842',
    recipient: '0241234567',
    category: 'Airtime & Data',
  },
  {
    id: 'tx-2',
    title: 'ECG Prepaid',
    subtitle: '25 Nov',
    date: '25 Nov 2026',
    amount: 50.0,
    type: 'debit',
    status: 'Successful',
    reference: 'GCB-48213119',
    recipient: 'Meter 0419-8821-02',
    category: 'Utilities',
    token: '4829-1930-5512-8841-2094',
  },
  {
    id: 'tx-3',
    title: 'MTN MoMo Transfer',
    subtitle: '23 Nov',
    date: '23 Nov 2026',
    amount: 180.0,
    type: 'debit',
    status: 'Successful',
    reference: 'GCB-48209914',
    recipient: 'Kwame Boateng · 0248812093',
    category: 'Mobile Money',
  },
  {
    id: 'tx-4',
    title: 'Student Allowance Credit',
    subtitle: '20 Nov',
    date: '20 Nov 2026',
    amount: 1200.0,
    type: 'credit',
    status: 'Successful',
    reference: 'GCB-48204501',
    recipient: 'NSS Secretariat',
    category: 'Inbound Credit',
  },
  {
    id: 'tx-5',
    title: 'Ghana Water (GWCL)',
    subtitle: '18 Nov',
    date: '18 Nov 2026',
    amount: 42.5,
    type: 'debit',
    status: 'Successful',
    reference: 'GCB-48198711',
    recipient: 'Acct 0992-4410',
    category: 'Utilities',
  },
  {
    id: 'tx-6',
    title: 'MTN 3 GB Data Bundle',
    subtitle: '15 Nov',
    date: '15 Nov 2026',
    amount: 20.0,
    type: 'debit',
    status: 'Successful',
    reference: 'GCB-48192004',
    recipient: '0241234567',
    category: 'Airtime & Data',
  },
  {
    id: 'tx-7',
    title: 'Campus Bookshop QR Pay',
    subtitle: '12 Nov',
    date: '12 Nov 2026',
    amount: 95.0,
    type: 'debit',
    status: 'Successful',
    reference: 'GCB-48188420',
    recipient: 'UG Bookshop Ltd',
    category: 'Merchant QR',
  },
  {
    id: 'tx-8',
    title: 'Cardless ATM Withdrawal',
    subtitle: '09 Nov',
    date: '09 Nov 2026',
    amount: 200.0,
    type: 'debit',
    status: 'Successful',
    reference: 'GCB-48181209',
    recipient: 'Legon ATM #03',
    category: 'Cash Withdrawal',
  },
];

export const PAYMENT_CATALOG: PaymentItem[] = [
  {
    id: 'airtime',
    group: 'Airtime and data',
    title: 'Buy Airtime',
    subtitle: 'Top up any number',
    searchKeywords: 'buy airtime top up any number mtn telecel at',
    icon: 'phone',
  },
  {
    id: 'data',
    group: 'Airtime and data',
    title: 'Buy Data Bundle',
    subtitle: 'Pick a bundle for any network',
    searchKeywords: 'buy data bundle pick a bundle for any network internet mtn telecel at',
    icon: 'wifi',
  },
  {
    id: 'ecg',
    group: 'Bills and fees',
    title: 'ECG Prepaid',
    subtitle: 'Top up your prepaid meter',
    searchKeywords: 'ecg prepaid top up your prepaid meter electricity power light',
    icon: 'bolt',
  },
  {
    id: 'bills',
    group: 'Bills and fees',
    title: 'Pay Bills',
    subtitle: 'Pay your other bills',
    searchKeywords: 'pay bills water gwcl dstv startimes internet tuition',
    icon: 'receipt',
  },
  {
    id: 'ghanagov',
    group: 'Bills and fees',
    title: 'Ghana.gov Payments',
    subtitle: 'Pay government fees',
    searchKeywords: 'ghana.gov payments pay government fees gra dvla passport tax',
    icon: 'landmark',
  },
  {
    id: 'cardless',
    group: 'Cash and cross-border',
    title: 'Cardless Withdrawal',
    subtitle: 'Get cash at an ATM without a card',
    searchKeywords: 'cardless withdrawal get cash at an atm without a card token',
    icon: 'banknote',
  },
  {
    id: 'papss',
    group: 'Cash and cross-border',
    title: 'PAPSS Payments',
    subtitle: 'Send money across Africa',
    searchKeywords: 'papss payments send money across africa nigeria kenya south africa fx',
    icon: 'globe',
  },
];

export const DATA_BUNDLES: Record<'MTN' | 'Telecel' | 'AT', DataBundleOption[]> = {
  MTN: [
    { id: 'b1', size: '1 GB', validity: '7 days', price: 10.0, label: '1 GB · 7 days · GHS 10.00' },
    { id: 'b2', size: '3 GB', validity: '30 days', price: 20.0, label: '3 GB · 30 days · GHS 20.00' },
    { id: 'b3', size: '10 GB', validity: '30 days', price: 50.0, label: '10 GB · 30 days · GHS 50.00' },
  ],
  Telecel: [
    { id: 't1', size: '1.5 GB', validity: '7 days', price: 10.0, label: '1.5 GB · 7 days · GHS 10.00' },
    { id: 't2', size: '4 GB', validity: '30 days', price: 20.0, label: '4 GB · 30 days · GHS 20.00' },
    { id: 't3', size: '12 GB', validity: '30 days', price: 50.0, label: '12 GB · 30 days · GHS 50.00' },
  ],
  AT: [
    { id: 'a1', size: '2 GB', validity: 'No expiry', price: 10.0, label: '2 GB · No expiry · GHS 10.00' },
    { id: 'a2', size: '5 GB', validity: 'No expiry', price: 20.0, label: '5 GB · No expiry · GHS 20.00' },
    { id: 'a3', size: '15 GB', validity: 'No expiry', price: 50.0, label: '15 GB · No expiry · GHS 50.00' },
  ],
};

export const GCB_FLASH_ITEMS = [
  {
    id: 'flash-1',
    title: 'Zero-fee GCB to GCB Transfers',
    detail: 'Instant transfers between GCB accounts remain free all semester.',
    actionLabel: 'Send now',
    flow: 'transfer' as const,
  },
  {
    id: 'flash-2',
    title: '24/7 ECG Prepaid Tokens',
    detail: 'Instant meter token delivery with saved meter history.',
    actionLabel: 'Top up meter',
    flow: 'ecg' as const,
  },
  {
    id: 'flash-3',
    title: 'Simple Mode Accessibility',
    detail: 'Switch anytime for larger buttons, clear balance, and quick actions.',
    actionLabel: 'Try Simple Mode',
    flow: null,
  },
];

export const INITIAL_CARD: CardDetails = {
  holderName: 'TRUTH MYSON',
  maskedPan: '4591 •••• •••• 7410',
  expiry: '08/29',
  cvv: '418',
  frozen: false,
  contactless: true,
  onlinePayments: true,
  dailyLimit: 2500,
};

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Airtime top-up confirmed',
    detail: 'GHS 10.00 sent to 0241234567 · Ref GCB-48213842',
    time: '27 Nov, 14:18',
    read: false,
  },
  {
    id: 'n2',
    title: 'New: Simple Mode is available',
    detail: 'Enable Simple Mode on Home for larger buttons and high contrast.',
    time: '26 Nov, 09:00',
    read: false,
  },
  {
    id: 'n3',
    title: 'ECG Prepaid token delivered',
    detail: 'GHS 50.00 token for meter 0419-8821-02 is ready in your receipt.',
    time: '25 Nov, 18:45',
    read: true,
  },
];

export const HELP_FAQS = [
  {
    q: 'What happens if a payment says "We could not confirm this payment"?',
    a: 'Do not immediately repeat the payment without checking Last 10 Transactions first. Use Retry only if the transaction does not appear in your recent list.',
  },
  {
    q: 'How do I switch between Standard View and Simple Mode?',
    a: 'Tap the Simple Mode switch below your account card on Home. You can return anytime via "Standard view" in the Simple Mode top bar.',
  },
  {
    q: 'How long does a Cardless Withdrawal code stay valid?',
    a: 'Generated ATM cash-out codes remain active for 15 minutes at any GCB ATM nationwide.',
  },
  {
    q: 'What is the USSD fallback if I have no mobile data?',
    a: 'Dial *422# from your registered MTN, Telecel, or AT line to check balances, buy airtime, or send MoMo offline.',
  },
];

export function formatGHS(amount: number): string {
  return `GHS ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function generateReference(): string {
  const num = Math.floor(10000000 + Math.random() * 89999999);
  return `GCB-${num}`;
}

export function generateMeterToken(): string {
  const block = () => Math.floor(1000 + Math.random() * 9000).toString();
  return `${block()}-${block()}-${block()}-${block()}-${block()}`;
}

export function generateCardlessCode(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export type ScreenId =
  | 'login'
  | 'home'
  | 'simple'
  | 'payments'
  | 'flow'
  | 'processing'
  | 'error'
  | 'receipt'
  | 'cards'
  | 'qr'
  | 'help'
  | 'more'
  | 'analysis'
  | 'accounts'
  | 'transactions';

export type PaymentFlowType =
  | 'data'
  | 'airtime'
  | 'transfer'
  | 'momo'
  | 'ecg'
  | 'bills'
  | 'ghanagov'
  | 'cardless'
  | 'papss';

export interface BankAccount {
  id: string;
  name: string;
  shortName: string;
  maskedNumber: string;
  fullNumber: string;
  branch: string;
  balance: number;
  currency: 'GHS';
  accountType: string;
}

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  amount: number;
  type: 'debit' | 'credit';
  status: 'Successful' | 'Pending' | 'Reversed';
  reference: string;
  recipient?: string;
  category: string;
  token?: string;
}

export interface PaymentItem {
  id: PaymentFlowType;
  group: 'Airtime and data' | 'Bills and fees' | 'Cash and cross-border';
  title: string;
  subtitle: string;
  searchKeywords: string;
  icon: 'phone' | 'wifi' | 'bolt' | 'receipt' | 'landmark' | 'banknote' | 'globe';
}

export interface DataBundleOption {
  id: string;
  size: string;
  validity: string;
  price: number;
  label: string;
}

export interface ReceiptData {
  title: string;
  subtitle: string;
  amount: number;
  rows: Array<{ label: string; value: string; mono?: boolean }>;
  token?: string;
}

export interface PendingSubmission {
  flowType: PaymentFlowType;
  title: string;
  amount: number;
  recipient: string;
  detailLabel: string;
  detailValue: string;
  category: string;
  generateToken?: boolean;
  simpleModeReturn?: boolean;
}

export interface CardDetails {
  holderName: string;
  maskedPan: string;
  expiry: string;
  cvv: string;
  frozen: boolean;
  contactless: boolean;
  onlinePayments: boolean;
  dailyLimit: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  time: string;
  read: boolean;
}

export interface PrototypeTasksState {
  revealedBalance: boolean;
  usedSimpleMode: boolean;
  searchedPayments: boolean;
  completedPayment: boolean;
  testedRetryFlow: boolean;
  testedTimeoutModal: boolean;
}

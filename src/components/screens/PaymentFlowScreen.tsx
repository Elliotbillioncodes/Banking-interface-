import React, { useMemo, useState } from 'react';
import { AlertTriangle, Check, ChevronLeft, Copy, Share2 } from 'lucide-react';
import { DATA_BUNDLES, formatGHS } from '../../data/mockBanking';
import {
  BankAccount,
  PaymentFlowType,
  PendingSubmission,
  ReceiptData,
} from '../../types/banking';

interface PaymentFormProps {
  flowType: PaymentFlowType;
  accounts: BankAccount[];
  activeAccountId: string;
  simpleModeReturn?: boolean;
  onBack: () => void;
  onSubmit: (submission: PendingSubmission) => void;
}

const FLOW_TITLES: Record<PaymentFlowType, string> = {
  data: 'Buy Data Bundle',
  airtime: 'Buy Airtime',
  transfer: 'Transfers',
  momo: 'Mobile Money',
  ecg: 'ECG Prepaid',
  bills: 'Pay Bills',
  ghanagov: 'Ghana.gov Payments',
  cardless: 'Cardless Withdrawal',
  papss: 'PAPSS Payments',
};

const PAPSS_RATES: Record<string, { currency: string; rate: number; bankLabel: string }> = {
  Nigeria: { currency: 'NGN', rate: 108.5, bankLabel: 'Access Bank Nigeria' },
  Kenya: { currency: 'KES', rate: 8.6, bankLabel: 'KCB Bank Kenya' },
  'South Africa': { currency: 'ZAR', rate: 1.21, bankLabel: 'Standard Bank SA' },
};

export const PaymentFlowScreen: React.FC<PaymentFormProps> = ({
  flowType,
  accounts,
  activeAccountId,
  simpleModeReturn = false,
  onBack,
  onSubmit,
}) => {
  const [fromId, setFromId] = useState(activeAccountId);
  const selectedAccount = accounts.find((a) => a.id === fromId) ?? accounts[0];

  // Shared & Flow-specific fields
  const [network, setNetwork] = useState<'MTN' | 'Telecel' | 'AT'>('MTN');
  const [mobileNumber, setMobileNumber] = useState('0241234567');
  const [bundleId, setBundleId] = useState('b2');

  const [amountInput, setAmountInput] = useState(() => {
    if (flowType === 'airtime') return '10';
    if (flowType === 'ecg') return '50';
    if (flowType === 'cardless') return '100';
    if (flowType === 'transfer') return '150';
    if (flowType === 'momo') return '80';
    if (flowType === 'bills') return '45';
    if (flowType === 'ghanagov') return '120';
    return '200';
  });

  const [recipientAccount, setRecipientAccount] = useState('1041180099124');
  const [recipientName, setRecipientName] = useState('Kofi Owusu');
  const [meterNumber, setMeterNumber] = useState('0419882102');
  const [biller, setBiller] = useState('Ghana Water (GWCL)');
  const [billRef, setBillRef] = useState('09924410');
  const [govAgency, setGovAgency] = useState('GRA · Tax Payment');
  const [govRef, setGovRef] = useState('GH-2026-88412');
  const [papssCountry, setPapssCountry] = useState<'Nigeria' | 'Kenya' | 'South Africa'>('Nigeria');
  const [papssAccount, setPapssAccount] = useState('0048192011');
  const [atmPin, setAtmPin] = useState('4821');

  const bundles = DATA_BUNDLES[network];
  const selectedBundle = bundles.find((b) => b.id === bundleId) ?? bundles[1];

  const handleNetworkChange = (next: 'MTN' | 'Telecel' | 'AT') => {
    setNetwork(next);
    setBundleId(DATA_BUNDLES[next][1].id);
  };

  const parsedAmount = useMemo(() => {
    if (flowType === 'data') return selectedBundle.price;
    const n = parseFloat(amountInput);
    return Number.isFinite(n) ? n : 0;
  }, [flowType, selectedBundle, amountInput]);

  const phoneDigitsValid = /^\d{10}$/.test(mobileNumber.trim());
  const hasEnoughBalance = parsedAmount > 0 && parsedAmount <= selectedAccount.balance;

  const validationError = useMemo(() => {
    if (parsedAmount <= 0) return 'Enter an amount greater than GHS 0.00.';
    if (parsedAmount > selectedAccount.balance) {
      return `Insufficient balance (${formatGHS(selectedAccount.balance)} available).`;
    }
    if (flowType === 'data' || flowType === 'airtime' || flowType === 'momo') {
      if (!phoneDigitsValid) return 'Enter a 10-digit number to continue.';
    }
    if (flowType === 'transfer' && recipientAccount.trim().length < 8) {
      return 'Enter a valid recipient account number.';
    }
    if (flowType === 'ecg' && meterNumber.trim().length < 6) {
      return 'Enter your ECG prepaid meter number.';
    }
    if (flowType === 'bills' && billRef.trim().length < 4) {
      return 'Enter your customer account reference.';
    }
    if (flowType === 'ghanagov' && govRef.trim().length < 5) {
      return 'Enter a valid Ghana.gov invoice reference.';
    }
    if (flowType === 'cardless' && !/^\d{4}$/.test(atmPin)) {
      return 'Enter a 4-digit secret cash-out PIN.';
    }
    if (flowType === 'papss' && papssAccount.trim().length < 6) {
      return 'Enter the recipient bank account number.';
    }
    return null;
  }, [
    parsedAmount,
    selectedAccount.balance,
    flowType,
    phoneDigitsValid,
    recipientAccount,
    meterNumber,
    billRef,
    govRef,
    atmPin,
    papssAccount,
  ]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validationError) return;

    if (flowType === 'data') {
      onSubmit({
        flowType,
        title: `${network} ${selectedBundle.size} Data Bundle`,
        amount: selectedBundle.price,
        recipient: mobileNumber.trim(),
        detailLabel: 'Bundle',
        detailValue: `${network} ${selectedBundle.size}`,
        category: 'Airtime & Data',
        simpleModeReturn,
      });
    } else if (flowType === 'airtime') {
      onSubmit({
        flowType,
        title: `${network} Airtime top-up`,
        amount: parsedAmount,
        recipient: mobileNumber.trim(),
        detailLabel: 'Network',
        detailValue: `${network} Airtime`,
        category: 'Airtime & Data',
        simpleModeReturn,
      });
    } else if (flowType === 'momo') {
      onSubmit({
        flowType,
        title: `${network} MoMo Transfer`,
        amount: parsedAmount,
        recipient: `${recipientName.trim() || 'Recipient'} · ${mobileNumber.trim()}`,
        detailLabel: 'Wallet',
        detailValue: `${network} Mobile Money`,
        category: 'Mobile Money',
        simpleModeReturn,
      });
    } else if (flowType === 'transfer') {
      onSubmit({
        flowType,
        title: `Transfer to ${recipientName.trim() || 'GCB Account'}`,
        amount: parsedAmount,
        recipient: `${recipientName.trim() || 'Recipient'} (${recipientAccount.trim()})`,
        detailLabel: 'Destination',
        detailValue: `GCB · ${recipientAccount.trim()}`,
        category: 'Transfers',
        simpleModeReturn,
      });
    } else if (flowType === 'ecg') {
      onSubmit({
        flowType,
        title: 'ECG Prepaid',
        amount: parsedAmount,
        recipient: `Meter ${meterNumber.trim()}`,
        detailLabel: 'Meter Number',
        detailValue: meterNumber.trim(),
        category: 'Utilities',
        generateToken: true,
        simpleModeReturn,
      });
    } else if (flowType === 'bills') {
      onSubmit({
        flowType,
        title: biller,
        amount: parsedAmount,
        recipient: `Acct ${billRef.trim()}`,
        detailLabel: 'Biller',
        detailValue: `${biller} · ${billRef.trim()}`,
        category: 'Bills',
        simpleModeReturn,
      });
    } else if (flowType === 'ghanagov') {
      onSubmit({
        flowType,
        title: 'Ghana.gov Payment',
        amount: parsedAmount,
        recipient: govRef.trim(),
        detailLabel: 'Agency',
        detailValue: govAgency,
        category: 'Government Fees',
        simpleModeReturn,
      });
    } else if (flowType === 'cardless') {
      onSubmit({
        flowType,
        title: 'Cardless Withdrawal',
        amount: parsedAmount,
        recipient: 'Any GCB ATM nationwide',
        detailLabel: 'ATM Cash Code',
        detailValue: '6-digit code generated',
        category: 'Cash Withdrawal',
        generateToken: true,
        simpleModeReturn,
      });
    } else {
      const fx = PAPSS_RATES[papssCountry];
      const converted = (parsedAmount * fx.rate).toLocaleString('en-US', {
        maximumFractionDigits: 2,
      });
      onSubmit({
        flowType,
        title: `PAPSS · ${papssCountry}`,
        amount: parsedAmount,
        recipient: `${fx.bankLabel} · ${papssAccount.trim()}`,
        detailLabel: 'Recipient gets',
        detailValue: `${fx.currency} ${converted}`,
        category: 'Cross-border',
        simpleModeReturn,
      });
    }
  };

  return (
    <form onSubmit={handleFormSubmit} className="flex flex-col flex-1 min-h-0">
      {/* Slim Back Header */}
      <div
        className="wf-header shrink-0 px-3 py-3 text-white flex items-center gap-2"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="min-w-[36px] min-h-[36px] -ml-1 rounded-full flex items-center justify-center hover:bg-white/10 active:scale-95 transition cursor-pointer"
        >
          <ChevronLeft className="w-5.5 h-5.5" />
        </button>
        <b className="text-[17px] font-bold truncate">{FLOW_TITLES[flowType]}</b>
      </div>

      {/* Form Fields */}
      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-4 space-y-3">
        <div>
          <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
            From account
          </label>
          <select
            value={fromId}
            onChange={(e) => setFromId(e.target.value)}
            className="wf-card w-full text-[14px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
          >
            {accounts.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.name} ({formatGHS(acc.balance)})
              </option>
            ))}
          </select>
        </div>

        {(flowType === 'data' || flowType === 'airtime' || flowType === 'momo') && (
          <>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Network
              </label>
              <select
                value={network}
                onChange={(e) => handleNetworkChange(e.target.value as 'MTN' | 'Telecel' | 'AT')}
                className="wf-card w-full text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              >
                <option value="MTN">MTN</option>
                <option value="Telecel">Telecel</option>
                <option value="AT">AT</option>
              </select>
            </div>

            {flowType === 'momo' && (
              <div>
                <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                  Recipient name
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="wf-card w-full text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
                />
              </div>
            )}

            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Mobile number
              </label>
              <input
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="0241234567"
                className="wf-card w-full font-mono-num text-[15px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              />
              <div className="text-[12px] text-[#3d4a52] mt-1">Provider charges may apply.</div>
            </div>
          </>
        )}

        {flowType === 'data' && (
          <div>
            <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
              Bundle
            </label>
            <select
              value={bundleId}
              onChange={(e) => setBundleId(e.target.value)}
              className="wf-card w-full text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
            >
              {bundles.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>
        )}

        {flowType === 'transfer' && (
          <>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Recipient account number
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={recipientAccount}
                onChange={(e) => setRecipientAccount(e.target.value.replace(/\D/g, '').slice(0, 16))}
                className="wf-card w-full font-mono-num text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Account name
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="wf-card w-full text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              />
              <div className="text-[12px] text-[var(--phone-ok)] mt-1 font-medium">
                Verified GCB account · Zero transfer fee
              </div>
            </div>
          </>
        )}

        {flowType === 'ecg' && (
          <div>
            <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
              Prepaid meter number
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={meterNumber}
              onChange={(e) => setMeterNumber(e.target.value)}
              className="wf-card w-full font-mono-num text-[15px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
            />
            <div className="text-[12px] text-[#3d4a52] mt-1">
              20-digit token is delivered on your receipt.
            </div>
          </div>
        )}

        {flowType === 'bills' && (
          <>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Select biller
              </label>
              <select
                value={biller}
                onChange={(e) => setBiller(e.target.value)}
                className="wf-card w-full text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              >
                <option value="Ghana Water (GWCL)">Ghana Water (GWCL)</option>
                <option value="DStv Ghana">DStv Ghana</option>
                <option value="StarTimes TV">StarTimes TV</option>
                <option value="University of Ghana Fees">University of Ghana Fees</option>
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Customer / Smartcard reference
              </label>
              <input
                type="text"
                value={billRef}
                onChange={(e) => setBillRef(e.target.value)}
                className="wf-card w-full font-mono-num text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              />
            </div>
          </>
        )}

        {flowType === 'ghanagov' && (
          <>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Agency / Service
              </label>
              <select
                value={govAgency}
                onChange={(e) => setGovAgency(e.target.value)}
                className="wf-card w-full text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              >
                <option value="GRA · Tax Payment">GRA · Tax Payment</option>
                <option value="DVLA · License Renewal">DVLA · License Renewal</option>
                <option value="Passport Office · Application">Passport Office · Application</option>
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Invoice / Reference code
              </label>
              <input
                type="text"
                value={govRef}
                onChange={(e) => setGovRef(e.target.value)}
                className="wf-card w-full font-mono-num text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              />
            </div>
          </>
        )}

        {flowType === 'cardless' && (
          <div>
            <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
              4-digit ATM cash-out PIN
            </label>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={atmPin}
              onChange={(e) => setAtmPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="wf-card w-full font-mono-num text-[15px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
            />
            <div className="text-[12px] text-[#3d4a52] mt-1">
              You will receive a 6-digit code valid for 15 minutes at any GCB ATM.
            </div>
          </div>
        )}

        {flowType === 'papss' && (
          <>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Destination country
              </label>
              <select
                value={papssCountry}
                onChange={(e) =>
                  setPapssCountry(e.target.value as 'Nigeria' | 'Kenya' | 'South Africa')
                }
                className="wf-card w-full text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              >
                <option value="Nigeria">Nigeria (NGN)</option>
                <option value="Kenya">Kenya (KES)</option>
                <option value="South Africa">South Africa (ZAR)</option>
              </select>
            </div>
            <div>
              <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
                Recipient bank account ({PAPSS_RATES[papssCountry].bankLabel})
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={papssAccount}
                onChange={(e) => setPapssAccount(e.target.value.replace(/\D/g, '').slice(0, 14))}
                className="wf-card w-full font-mono-num text-[14.5px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
              />
            </div>
          </>
        )}

        {flowType !== 'data' && (
          <div>
            <label className="block text-[12.5px] font-bold text-[var(--phone-tx)] mb-1">
              Amount (GHS)
            </label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="wf-card w-full font-mono-num text-[15px] px-2.5 py-2.5 rounded-xl bg-white text-[var(--phone-tx)] border-[1.5px] border-[#b8c0c5] focus:outline-none focus:border-[var(--hd)]"
            />
            {flowType === 'papss' && parsedAmount > 0 && (
              <div className="text-[12px] font-medium text-[#3d4a52] mt-1 tabular-nums">
                Estimated payout: {PAPSS_RATES[papssCountry].currency}{' '}
                {(parsedAmount * PAPSS_RATES[papssCountry].rate).toLocaleString('en-US', {
                  maximumFractionDigits: 2,
                })}
              </div>
            )}
            {flowType === 'cardless' && (
              <div className="flex gap-1.5 mt-2">
                {['50', '100', '200', '500'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmountInput(preset)}
                    className={`flex-1 py-1.5 rounded-lg text-[12px] font-bold border cursor-pointer transition ${
                      amountInput === preset
                        ? 'bg-[var(--hd)] text-white border-[var(--hd)]'
                        : 'bg-white text-[var(--phone-tx)] border-[#cbd5e1]'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sticky Total & Submit (S3 pattern) */}
      <div
        className="wf-card newbox shrink-0 mx-1.5 mb-2 p-3 rounded-xl"
        style={{ backgroundColor: '#ffffff', border: '1px solid var(--phone-line)' }}
      >
        <div className="flex items-center justify-between font-bold text-[14.5px] mb-2 tabular-nums">
          <span className="flex items-center text-[var(--phone-tx)]">
            You pay <em className="newtag not-italic">NEW</em>
          </span>
          <span className="text-[var(--phone-tx)]">{formatGHS(parsedAmount)}</span>
        </div>

        <button
          type="submit"
          disabled={Boolean(validationError) || !hasEnoughBalance}
          className="wf-btn-primary w-full py-3 rounded-xl font-bold text-[15px] text-white transition active:scale-[0.99] disabled:bg-[#c3c9cd] disabled:cursor-not-allowed cursor-pointer"
          style={
            !validationError && hasEnoughBalance ? { backgroundColor: 'var(--hd)' } : undefined
          }
        >
          Submit
        </button>

        {validationError && (
          <div className="text-[12px] text-[#b5321a] font-medium text-center mt-1.5">
            {validationError}
          </div>
        )}
      </div>
    </form>
  );
};

export const ProcessingScreen: React.FC = () => (
  <div className="flex flex-col flex-1 min-h-0">
    <div
      className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center"
      style={{ backgroundColor: 'var(--hd)' }}
    >
      <b className="text-[18px] font-bold">Payment</b>
      <em className="newtag not-italic">NEW</em>
    </div>
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div
        className="w-14 h-14 rounded-full border-[5px] border-[#d5dadd] animate-spin"
        style={{ borderTopColor: 'var(--hd)' }}
        aria-hidden="true"
      />
      <h3 className="mt-4 text-[18px] font-bold text-[var(--phone-tx)]">Confirming payment…</h3>
      <p className="mt-1 text-[13.5px] text-[var(--phone-mut)]">
        Please keep this screen open while GCB verifies your transaction.
      </p>
    </div>
  </div>
);

interface ErrorScreenProps {
  onRetry: () => void;
  onCheckTransactions: () => void;
}

export const ErrorScreen: React.FC<ErrorScreenProps> = ({ onRetry, onCheckTransactions }) => (
  <div className="flex flex-col flex-1 min-h-0">
    <div
      className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center"
      style={{ backgroundColor: 'var(--hd)' }}
    >
      <b className="text-[18px] font-bold">Payment</b>
      <em className="newtag not-italic">NEW</em>
    </div>

    <div className="flex-1 flex flex-col items-center justify-center px-5 text-center">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-white"
        style={{ backgroundColor: 'var(--phone-warn)' }}
      >
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h3 className="mt-4 text-[18.5px] font-bold text-[var(--phone-tx)] leading-snug">
        We could not confirm this payment
      </h3>
      <p className="mt-1.5 text-[13.5px] text-[#3d4a52] leading-relaxed">
        The connection was lost. Check your recent transactions before you try again.
      </p>
    </div>

    <div
      className="shrink-0 p-3 pb-4 bg-white space-y-2"
      style={{ borderTop: '1px solid var(--phone-line)' }}
    >
      <button
        type="button"
        onClick={onRetry}
        className="wf-btn-primary w-full py-3 rounded-xl font-bold text-[15px] text-white cursor-pointer active:scale-[0.99] transition"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        Retry
      </button>
      <button
        type="button"
        onClick={onCheckTransactions}
        className="wf-btn-secondary w-full py-2.5 rounded-xl font-bold text-[14.5px] border-2 cursor-pointer active:scale-[0.99] transition"
        style={{ borderColor: 'var(--hd)', color: 'var(--hd)' }}
      >
        Check Last 10 Transactions
      </button>
    </div>
  </div>
);

interface ReceiptScreenProps {
  receipt: ReceiptData;
  onDone: () => void;
  onShareReceipt: () => void;
  onCopyToken?: (token: string) => void;
}

export const ReceiptScreen: React.FC<ReceiptScreenProps> = ({
  receipt,
  onDone,
  onShareReceipt,
  onCopyToken,
}) => (
  <div className="flex flex-col flex-1 min-h-0">
    <div
      className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center"
      style={{ backgroundColor: 'var(--hd)' }}
    >
      <b className="text-[18px] font-bold">Payment</b>
      <em className="newtag not-italic">NEW</em>
    </div>

    <div className="flex-1 overflow-y-auto phone-scroll pb-4">
      <div className="flex flex-col items-center text-center pt-5 pb-3 px-4">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-white"
          style={{ backgroundColor: 'var(--phone-ok)' }}
        >
          <Check className="w-9 h-9" />
        </div>
        <h3 className="mt-3 text-[18.5px] font-bold text-[var(--phone-tx)]">{receipt.title}</h3>
        <p className="text-[13.5px] text-[#3d4a52] mt-0.5">{receipt.subtitle}</p>
      </div>

      {receipt.token && (
        <div
          className="wf-card mx-3 mb-2.5 p-3 rounded-xl text-center"
          style={{ backgroundColor: '#FFF3EB', border: '1px solid #FDBA74' }}
        >
          <div className="text-[11px] font-bold uppercase tracking-wide text-[var(--accd)]">
            Generated Code / Token
          </div>
          <div className="font-mono-num text-[17px] font-bold text-[var(--phone-tx)] mt-1 tracking-wider">
            {receipt.token}
          </div>
          {onCopyToken && (
            <button
              type="button"
              onClick={() => onCopyToken(receipt.token!)}
              className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-bold text-[var(--accd)] underline cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy code
            </button>
          )}
        </div>
      )}

      <div
        className="wf-card mx-3 rounded-xl px-3 py-1"
        style={{
          backgroundColor: 'var(--phone-card)',
          border: '1px solid var(--phone-line)',
        }}
      >
        {receipt.rows.map((row, idx) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-3 py-2.5 text-[13.5px] ${
              idx < receipt.rows.length - 1 ? 'border-b border-[var(--phone-line)]' : ''
            }`}
          >
            <span className="text-[var(--phone-mut)]">{row.label}</span>
            <b
              className={`text-right text-[var(--phone-tx)] truncate ${
                row.mono ? 'font-mono-num' : 'tabular-nums'
              }`}
            >
              {row.value}
            </b>
          </div>
        ))}
      </div>
    </div>

    <div
      className="shrink-0 p-3 pb-4 bg-white space-y-2"
      style={{ borderTop: '1px solid var(--phone-line)' }}
    >
      <button
        type="button"
        onClick={onDone}
        className="wf-btn-primary w-full py-3 rounded-xl font-bold text-[15px] text-white cursor-pointer active:scale-[0.99] transition"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        Done
      </button>
      <button
        type="button"
        onClick={onShareReceipt}
        className="wf-btn-secondary w-full py-2.5 rounded-xl font-bold text-[14.5px] border-2 flex items-center justify-center gap-1.5 cursor-pointer active:scale-[0.99] transition"
        style={{ borderColor: 'var(--hd)', color: 'var(--hd)' }}
      >
        <Share2 className="w-4 h-4" /> Share receipt
      </button>
    </div>
  </div>
);

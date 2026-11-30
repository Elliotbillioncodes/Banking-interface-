import React, { useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  FileDown,
  HelpCircle,
  Lock,
  PhoneCall,
  QrCode,
  Search,
  ShieldCheck,
  Snowflake,
  Unlock,
} from 'lucide-react';
import { HELP_FAQS, formatGHS } from '../../data/mockBanking';
import {
  BankAccount,
  CardDetails,
  PaymentFlowType,
  Transaction,
} from '../../types/banking';

/* ---------- Login Screen ---------- */
interface LoginScreenProps {
  onLogin: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [pin, setPin] = useState('2026');
  const [error, setError] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.length < 4) {
      setError('Enter your 4-digit mobile PIN.');
      return;
    }
    setError('');
    onLogin();
  };

  return (
    <div
      className="wf-header flex-1 flex flex-col items-center justify-center text-center p-6 text-white"
      style={{ backgroundColor: 'var(--hd)' }}
    >
      <div
        className="w-[72px] h-[72px] rounded-2xl flex items-center justify-center font-extrabold text-[22px] text-[#20272b] mb-4 shadow-sm"
        style={{ backgroundColor: 'var(--gold)' }}
      >
        GCB
      </div>
      <h2 className="text-[20px] font-bold">Welcome back, Ama</h2>
      <p className="text-[13px] opacity-85 mt-1 mb-5">
        Enter any 4-digit PIN or use quick sign-in to preview the redesigned app.
      </p>

      <form onSubmit={handleSignIn} className="w-full space-y-3">
        <input
          type="password"
          inputMode="numeric"
          maxLength={4}
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
          aria-label="4-digit PIN"
          className="w-full text-center font-mono-num tracking-[0.5em] text-[20px] py-2.5 rounded-xl bg-white/15 text-white placeholder:text-white/60 border border-white/30 focus:outline-none focus:border-white"
        />
        {error && <div className="text-[12px] text-[#ffd4b3]">{error}</div>}
        <button
          type="submit"
          className="w-full py-3 rounded-xl font-bold text-[15px] text-[#1b1b1b] cursor-pointer active:scale-[0.99] transition"
          style={{ backgroundColor: 'var(--acc)' }}
        >
          Sign in to GCB
        </button>
      </form>

      <button
        type="button"
        onClick={onLogin}
        className="mt-4 text-[12.5px] underline underline-offset-2 opacity-90 hover:opacity-100 cursor-pointer"
      >
        Unlock with Biometrics
      </button>
    </div>
  );
};

/* ---------- Accounts Screen ---------- */
interface AccountsScreenProps {
  accounts: BankAccount[];
  activeAccountId: string;
  onSelectAccount: (id: string) => void;
  onBack: () => void;
  onTransfer: () => void;
}

export const AccountsScreen: React.FC<AccountsScreenProps> = ({
  accounts,
  activeAccountId,
  onSelectAccount,
  onBack,
  onTransfer,
}) => (
  <div className="flex flex-col flex-1 min-h-0">
    <div
      className="wf-header shrink-0 px-3 py-3 text-white flex items-center gap-2"
      style={{ backgroundColor: 'var(--hd)' }}
    >
      <button
        type="button"
        onClick={onBack}
        aria-label="Back"
        className="min-w-[36px] min-h-[36px] -ml-1 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer"
      >
        <ChevronLeft className="w-5.5 h-5.5" />
      </button>
      <b className="text-[17px] font-bold">My Accounts</b>
    </div>

    <div className="flex-1 overflow-y-auto phone-scroll p-3 space-y-2.5">
      {accounts.map((acc) => {
        const isActive = acc.id === activeAccountId;
        return (
          <div
            key={acc.id}
            className="wf-card rounded-2xl p-3.5"
            style={{
              backgroundColor: 'var(--phone-card)',
              border: isActive ? '2px solid var(--hd)' : '1px solid var(--phone-line)',
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <b className="block text-[14.5px] font-bold text-[var(--phone-tx)]">{acc.name}</b>
                <small className="block text-[12px] text-[var(--phone-mut)] font-mono-num mt-0.5">
                  {acc.fullNumber}
                </small>
                <small className="block text-[11.5px] text-[var(--phone-mut)] mt-0.5">
                  {acc.branch} · {acc.accountType}
                </small>
              </div>
              {isActive && (
                <span className="text-[11px] font-bold text-[var(--phone-ok)] shrink-0">
                  Primary
                </span>
              )}
            </div>

            <div className="mt-3 pt-2.5 border-t border-[var(--phone-line)] flex items-center justify-between">
              <div>
                <small className="block text-[11px] text-[var(--phone-mut)]">Available Balance</small>
                <b className="text-[17px] font-extrabold text-[var(--phone-tx)] tabular-nums">
                  {formatGHS(acc.balance)}
                </b>
              </div>
              {!isActive ? (
                <button
                  type="button"
                  onClick={() => onSelectAccount(acc.id)}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-bold text-white cursor-pointer"
                  style={{ backgroundColor: 'var(--hd)' }}
                >
                  Set active
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onTransfer}
                  className="px-3 py-1.5 rounded-lg text-[12px] font-bold border border-[var(--hd)] text-[var(--hd)] cursor-pointer"
                >
                  Send money
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

/* ---------- Last 10 Transactions Screen ---------- */
interface TransactionsScreenProps {
  transactions: Transaction[];
  onBack: () => void;
  onSelectTransaction: (tx: Transaction) => void;
}

export const TransactionsScreen: React.FC<TransactionsScreenProps> = ({
  transactions,
  onBack,
  onSelectTransaction,
}) => {
  const [filter, setFilter] = useState<'all' | 'debit' | 'credit'>('all');
  const shown = transactions.slice(0, 10).filter((t) => filter === 'all' || t.type === filter);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div
        className="wf-header shrink-0 px-3 py-3 text-white flex items-center gap-2"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="min-w-[36px] min-h-[36px] -ml-1 rounded-full flex items-center justify-center hover:bg-white/10 cursor-pointer"
        >
          <ChevronLeft className="w-5.5 h-5.5" />
        </button>
        <b className="text-[17px] font-bold">Last 10 Transactions</b>
      </div>

      <div className="p-3 pb-1 shrink-0">
        <div className="grid grid-cols-3 p-1 rounded-full bg-[#dde0e3]">
          {(['all', 'debit', 'credit'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`py-1.5 rounded-full text-[12px] font-semibold capitalize cursor-pointer transition ${
                filter === tab ? 'text-white' : 'text-[var(--phone-mut)]'
              }`}
              style={filter === tab ? { backgroundColor: 'var(--hd)' } : undefined}
            >
              {tab === 'all' ? 'All' : tab === 'debit' ? 'Sent / Paid' : 'Received'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll px-3 pb-6">
        {shown.map((tx) => (
          <button
            key={tx.id}
            type="button"
            onClick={() => onSelectTransaction(tx)}
            className="w-full flex items-center justify-between gap-2 py-2.5 text-left border-b border-[var(--phone-line)] hover:bg-black/[0.025] cursor-pointer"
          >
            <div className="min-w-0">
              <b className="block text-[13.5px] font-semibold text-[var(--phone-tx)] truncate">
                {tx.title}
              </b>
              <small className="block text-[11.5px] text-[var(--phone-mut)] truncate">
                {tx.date} · {tx.reference}
              </small>
            </div>
            <div className="text-right shrink-0">
              <b
                className={`block text-[13.5px] font-bold tabular-nums ${
                  tx.type === 'credit' ? 'text-[#1f8a4c]' : 'text-[var(--phone-tx)]'
                }`}
              >
                {tx.type === 'credit' ? '+ ' : '- '}
                {formatGHS(tx.amount)}
              </b>
              <span className="text-[11px] font-bold" style={{ color: 'var(--phone-ok)' }}>
                {tx.status}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ---------- Cards Screen ---------- */
interface CardsScreenProps {
  card: CardDetails;
  onUpdateCard: (next: CardDetails) => void;
  onToast: (msg: string) => void;
}

export const CardsScreen: React.FC<CardsScreenProps> = ({ card, onUpdateCard, onToast }) => {
  const [showSensitive, setShowSensitive] = useState(false);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div
        className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center justify-between"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <b className="text-[18px] font-bold">Cards</b>
        <span className="text-[12px] opacity-85">
          {card.frozen ? 'Card frozen' : 'Active'}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-7 space-y-3">
        {/* Visual Debit Card */}
        <div
          className="wf-card rounded-2xl p-4 text-white relative overflow-hidden transition-opacity"
          style={{
            backgroundColor: card.frozen ? '#6d777d' : '#2f3d46',
            opacity: card.frozen ? 0.85 : 1,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-bold tracking-wide uppercase opacity-90">
              GCB Visa Debit
            </span>
            <CreditCard className="w-5 h-5 opacity-80" />
          </div>

          <div className="font-mono-num text-[16px] font-semibold tracking-wider mt-5 mb-4">
            {showSensitive ? '4591 8204 3319 7410' : card.maskedPan}
          </div>

          <div className="flex items-end justify-between text-[12px]">
            <div>
              <small className="block opacity-70 text-[10px]">CARD HOLDER</small>
              <b className="tracking-wide">{card.holderName}</b>
            </div>
            <div className="flex gap-4 text-right font-mono-num">
              <div>
                <small className="block opacity-70 text-[10px]">EXP</small>
                <b>{card.expiry}</b>
              </div>
              <div>
                <small className="block opacity-70 text-[10px]">CVV</small>
                <b>{showSensitive ? card.cvv : '•••'}</b>
              </div>
            </div>
          </div>
        </div>

        {/* Card Quick Controls */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !card.frozen;
              onUpdateCard({ ...card, frozen: next });
              onToast(next ? 'Card temporarily frozen' : 'Card unfrozen and ready');
            }}
            className="wf-card flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-bold text-[13px] cursor-pointer"
            style={{
              backgroundColor: card.frozen ? '#fdf1e3' : '#ffffff',
              border: '1px solid var(--phone-line)',
              color: card.frozen ? '#b86a0e' : 'var(--phone-tx)',
            }}
          >
            {card.frozen ? <Unlock className="w-4 h-4" /> : <Snowflake className="w-4 h-4" />}
            <span>{card.frozen ? 'Unfreeze Card' : 'Freeze Card'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowSensitive((s) => !s)}
            className="wf-card flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-bold text-[13px] cursor-pointer"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid var(--phone-line)',
              color: 'var(--phone-tx)',
            }}
          >
            {showSensitive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{showSensitive ? 'Hide details' : 'View CVV'}</span>
          </button>
        </div>

        {/* Toggles */}
        <div
          className="wf-card rounded-xl divide-y divide-[var(--phone-line)]"
          style={{
            backgroundColor: 'var(--phone-card)',
            border: '1px solid var(--phone-line)',
          }}
        >
          <button
            type="button"
            onClick={() => {
              onUpdateCard({ ...card, contactless: !card.contactless });
              onToast(`Contactless payments ${!card.contactless ? 'enabled' : 'disabled'}`);
            }}
            className="w-full flex items-center justify-between p-3 text-left cursor-pointer"
          >
            <div>
              <b className="block text-[13.5px] text-[var(--phone-tx)]">Contactless tap-to-pay</b>
              <small className="text-[11.5px] text-[var(--phone-mut)]">
                Allow NFC POS terminals
              </small>
            </div>
            <span
              className={`w-10 h-6 rounded-full relative transition-colors ${
                card.contactless ? 'bg-[#1f8a4c]' : 'bg-[#c5cbd0]'
              }`}
            >
              <span
                className={`absolute top-[3px] w-[18px] h-[18px] rounded-full bg-white transition-transform ${
                  card.contactless ? 'translate-x-[19px]' : 'translate-x-[3px]'
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onUpdateCard({ ...card, onlinePayments: !card.onlinePayments });
              onToast(`Online payments ${!card.onlinePayments ? 'enabled' : 'disabled'}`);
            }}
            className="w-full flex items-center justify-between p-3 text-left cursor-pointer"
          >
            <div>
              <b className="block text-[13.5px] text-[var(--phone-tx)]">Online & international</b>
              <small className="text-[11.5px] text-[var(--phone-mut)]">
                E-commerce and web checkouts
              </small>
            </div>
            <span
              className={`w-10 h-6 rounded-full relative transition-colors ${
                card.onlinePayments ? 'bg-[#1f8a4c]' : 'bg-[#c5cbd0]'
              }`}
            >
              <span
                className={`absolute top-[3px] w-[18px] h-[18px] rounded-full bg-white transition-transform ${
                  card.onlinePayments ? 'translate-x-[19px]' : 'translate-x-[3px]'
                }`}
              />
            </span>
          </button>
        </div>

        {/* Daily Limit Slider */}
        <div
          className="wf-card rounded-xl p-3"
          style={{
            backgroundColor: 'var(--phone-card)',
            border: '1px solid var(--phone-line)',
          }}
        >
          <div className="flex items-center justify-between text-[13px] mb-2">
            <b className="text-[var(--phone-tx)]">Daily spend limit</b>
            <b className="font-mono-num text-[var(--phone-tx)]">{formatGHS(card.dailyLimit)}</b>
          </div>
          <input
            type="range"
            min={500}
            max={5000}
            step={250}
            value={card.dailyLimit}
            onChange={(e) => onUpdateCard({ ...card, dailyLimit: Number(e.target.value) })}
            className="w-full accent-[#4a5963] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};

/* ---------- QR Pay / Receive Screen ---------- */
interface QrScreenProps {
  account: BankAccount;
  onSimulateScanPay: (merchant: string, amount: number) => void;
  onToast: (msg: string) => void;
}

export const QrScreen: React.FC<QrScreenProps> = ({ account, onSimulateScanPay, onToast }) => {
  const [mode, setMode] = useState<'scan' | 'receive'>('scan');

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div
        className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center justify-between"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <b className="text-[18px] font-bold">GhQR Pay</b>
        <span className="text-[12px] opacity-85">Instant merchant pay</span>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-7">
        <div className="grid grid-cols-2 p-1 rounded-full bg-[#dde0e3] mb-3">
          <button
            type="button"
            onClick={() => setMode('scan')}
            className={`py-1.5 rounded-full text-[12px] font-semibold cursor-pointer ${
              mode === 'scan' ? 'text-white' : 'text-[var(--phone-mut)]'
            }`}
            style={mode === 'scan' ? { backgroundColor: 'var(--hd)' } : undefined}
          >
            Scan to Pay
          </button>
          <button
            type="button"
            onClick={() => setMode('receive')}
            className={`py-1.5 rounded-full text-[12px] font-semibold cursor-pointer ${
              mode === 'receive' ? 'text-white' : 'text-[var(--phone-mut)]'
            }`}
            style={mode === 'receive' ? { backgroundColor: 'var(--hd)' } : undefined}
          >
            My QR Code
          </button>
        </div>

        {mode === 'scan' ? (
          <div className="space-y-3">
            <div
              className="rounded-2xl p-5 flex flex-col items-center justify-center text-center text-white"
              style={{ backgroundColor: '#232d33' }}
            >
              <div className="w-36 h-36 rounded-xl border-2 border-dashed border-[#f1c75b] flex flex-col items-center justify-center">
                <QrCode className="w-12 h-12 text-[#f1c75b]" />
                <span className="text-[11px] mt-2 opacity-85">Align GhQR inside frame</span>
              </div>
              <p className="text-[12px] opacity-80 mt-3">
                Test instant QR checkout using a sample campus merchant below.
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onSimulateScanPay('UG Night Market · Waakye Joint', 35)}
                className="wf-card w-full flex items-center justify-between p-3 rounded-xl text-left cursor-pointer hover:brightness-[0.98]"
                style={{
                  backgroundColor: 'var(--phone-card)',
                  border: '1px solid var(--phone-line)',
                }}
              >
                <div>
                  <b className="block text-[13.5px] text-[var(--phone-tx)]">
                    Simulate scan: UG Night Market
                  </b>
                  <small className="text-[12px] text-[var(--phone-mut)]">Merchant ID: GHQR-4019</small>
                </div>
                <b className="text-[13.5px] text-[var(--hd)] tabular-nums">GHS 35.00</b>
              </button>

              <button
                type="button"
                onClick={() => onSimulateScanPay('Legon Pharmacy Express', 68)}
                className="wf-card w-full flex items-center justify-between p-3 rounded-xl text-left cursor-pointer hover:brightness-[0.98]"
                style={{
                  backgroundColor: 'var(--phone-card)',
                  border: '1px solid var(--phone-line)',
                }}
              >
                <div>
                  <b className="block text-[13.5px] text-[var(--phone-tx)]">
                    Simulate scan: Legon Pharmacy
                  </b>
                  <small className="text-[12px] text-[var(--phone-mut)]">Merchant ID: GHQR-8820</small>
                </div>
                <b className="text-[13.5px] text-[var(--hd)] tabular-nums">GHS 68.00</b>
              </button>
            </div>
          </div>
        ) : (
          <div
            className="wf-card rounded-2xl p-4 text-center"
            style={{
              backgroundColor: 'var(--phone-card)',
              border: '1px solid var(--phone-line)',
            }}
          >
            <b className="block text-[15px] text-[var(--phone-tx)]">Ama Mensah</b>
            <small className="block text-[12px] text-[var(--phone-mut)] font-mono-num">
              {account.fullNumber}
            </small>
            <div className="my-4 mx-auto w-40 h-40 rounded-xl bg-white border border-[var(--phone-line)] flex items-center justify-center">
              <QrCode className="w-28 h-28 text-[#1f2a30]" />
            </div>
            <button
              type="button"
              onClick={() => onToast('Account QR code copied to clipboard')}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold underline cursor-pointer"
              style={{ color: 'var(--hd)' }}
            >
              <Copy className="w-3.5 h-3.5" /> Copy payment link
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------- Help Screen ---------- */
interface HelpScreenProps {
  onToast: (msg: string) => void;
}

export const HelpScreen: React.FC<HelpScreenProps> = ({ onToast }) => {
  const [query, setQuery] = useState('');
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [callbackSent, setCallbackSent] = useState(false);

  const filtered = HELP_FAQS.filter(
    (f) =>
      !query.trim() ||
      f.q.toLowerCase().includes(query.toLowerCase()) ||
      f.a.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div
        className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <b className="text-[18px] font-bold">Help & Support</b>
      </div>

      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-7 space-y-3">
        <div
          className="wf-card flex items-center gap-2 rounded-xl px-2.5 py-2 bg-white"
          style={{ border: '1.5px solid #b8c0c5' }}
        >
          <Search className="w-4 h-4 text-[#55636b]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help topics"
            className="w-full text-[14px] bg-transparent focus:outline-none text-[var(--phone-tx)]"
          />
        </div>

        <div className="space-y-1.5">
          {filtered.map((item, idx) => {
            const expanded = openIdx === idx;
            return (
              <div
                key={item.q}
                className="wf-card rounded-xl overflow-hidden"
                style={{
                  backgroundColor: 'var(--phone-card)',
                  border: '1px solid var(--phone-line)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(expanded ? null : idx)}
                  className="w-full flex items-center justify-between gap-2 p-3 text-left text-[13.5px] font-bold text-[var(--phone-tx)] cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      expanded ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="px-3 pb-3 text-[12.5px] text-[var(--phone-mut)] leading-relaxed border-t border-[var(--phone-line)] pt-2">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          className="wf-card rounded-xl p-3"
          style={{
            backgroundColor: 'var(--phone-card)',
            border: '1px solid var(--phone-line)',
          }}
        >
          <div className="flex items-center gap-2 text-[13.5px] font-bold text-[var(--phone-tx)]">
            <HelpCircle className="w-4 h-4 text-[var(--accd)]" />
            <span>Need urgent assistance?</span>
          </div>
          <p className="text-[12px] text-[var(--phone-mut)] mt-1 mb-2.5">
            Offline USSD code: <span className="font-mono-num font-bold">*422#</span> · 24/7 Toll-free
            0800 422 422
          </p>
          <button
            type="button"
            onClick={() => {
              setCallbackSent(true);
              onToast('Callback request logged for Ama Mensah');
            }}
            className="wf-btn-primary w-full py-2.5 rounded-xl font-bold text-[13.5px] text-white flex items-center justify-center gap-1.5 cursor-pointer"
            style={{ backgroundColor: callbackSent ? 'var(--phone-ok)' : 'var(--hd)' }}
          >
            {callbackSent ? (
              <>
                <Check className="w-4 h-4" /> Callback requested
              </>
            ) : (
              <>
                <PhoneCall className="w-4 h-4" /> Request agent callback
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------- More Screen ---------- */
interface MoreScreenProps {
  onTriggerTimeout: () => void;
  onEnableSimpleMode: () => void;
  onStartFlow: (flow: PaymentFlowType) => void;
  onLogout: () => void;
  onToast: (msg: string) => void;
}

export const MoreScreen: React.FC<MoreScreenProps> = ({
  onTriggerTimeout,
  onEnableSimpleMode,
  onStartFlow,
  onLogout,
  onToast,
}) => (
  <div className="flex flex-col flex-1 min-h-0">
    <div
      className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center"
      style={{ backgroundColor: 'var(--hd)' }}
    >
      <b className="text-[18px] font-bold">More & Settings</b>
    </div>

    <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-7 space-y-2">
      <div
        className="wf-card rounded-xl p-3 flex items-center gap-3"
        style={{
          backgroundColor: 'var(--phone-card)',
          border: '1px solid var(--phone-line)',
        }}
      >
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm text-[#1f2a30]"
          style={{ backgroundColor: 'var(--gold)' }}
        >
          AM
        </div>
        <div className="min-w-0">
          <b className="block text-[14.5px] text-[var(--phone-tx)]">Ama Mensah</b>
          <small className="text-[12px] text-[var(--phone-mut)]">Legon Campus · Student Tier</small>
        </div>
      </div>

      <button
        type="button"
        onClick={onEnableSimpleMode}
        className="wf-card w-full flex items-center justify-between p-3 rounded-xl text-left cursor-pointer"
        style={{
          backgroundColor: 'var(--phone-card)',
          border: '1px solid var(--phone-line)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4.5 h-4.5 text-[var(--accd)]" />
          <div>
            <b className="block text-[13.5px] text-[var(--phone-tx)]">Switch to Simple Mode</b>
            <small className="text-[11.5px] text-[var(--phone-mut)]">Larger buttons & balance</small>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#7a858b]" />
      </button>

      <button
        type="button"
        onClick={() => onStartFlow('papss')}
        className="wf-card w-full flex items-center justify-between p-3 rounded-xl text-left cursor-pointer"
        style={{
          backgroundColor: 'var(--phone-card)',
          border: '1px solid var(--phone-line)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <FileDown className="w-4.5 h-4.5 text-[var(--hd)]" />
          <div>
            <b className="block text-[13.5px] text-[var(--phone-tx)]">Cross-border PAPSS</b>
            <small className="text-[11.5px] text-[var(--phone-mut)]">Send to Nigeria, Kenya, SA</small>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#7a858b]" />
      </button>

      <button
        type="button"
        onClick={() => onToast('November 2026 PDF statement prepared')}
        className="wf-card w-full flex items-center justify-between p-3 rounded-xl text-left cursor-pointer"
        style={{
          backgroundColor: 'var(--phone-card)',
          border: '1px solid var(--phone-line)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <FileDown className="w-4.5 h-4.5 text-[var(--hd)]" />
          <div>
            <b className="block text-[13.5px] text-[var(--phone-tx)]">Download e-Statement</b>
            <small className="text-[11.5px] text-[var(--phone-mut)]">Stamped PDF for current month</small>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#7a858b]" />
      </button>

      <button
        type="button"
        onClick={onTriggerTimeout}
        className="wf-card newbox w-full flex items-center justify-between p-3 rounded-xl text-left cursor-pointer"
        style={{
          backgroundColor: 'var(--phone-card)',
          border: '1px solid var(--phone-line)',
        }}
      >
        <div className="flex items-center gap-2.5">
          <Lock className="w-4.5 h-4.5 text-[var(--accd)]" />
          <div>
            <b className="block text-[13.5px] text-[var(--phone-tx)]">
              Preview Session Timeout <em className="newtag not-italic">NEW</em>
            </b>
            <small className="text-[11.5px] text-[var(--phone-mut)]">
              Test 15-second safety warning
            </small>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-[#7a858b]" />
      </button>

      <button
        type="button"
        onClick={onLogout}
        className="wf-btn-secondary w-full py-2.5 rounded-xl font-bold text-[14px] border-2 mt-2 cursor-pointer"
        style={{ borderColor: '#b5321a', color: '#b5321a' }}
      >
        Log out of GCB Mobile
      </button>
    </div>
  </div>
);

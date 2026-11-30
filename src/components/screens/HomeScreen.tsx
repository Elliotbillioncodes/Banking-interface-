import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Bell,
  Eye,
  EyeOff,
  FileText,
  Power,
  ReceiptText,
  Share2,
  Smartphone,
  Wallet,
} from 'lucide-react';
import { GCB_FLASH_ITEMS, formatGHS } from '../../data/mockBanking';
import { BankAccount, PaymentFlowType, ScreenId, Transaction } from '../../types/banking';

interface HomeScreenProps {
  account: BankAccount;
  balanceVisible: boolean;
  onToggleBalance: () => void;
  transactions: Transaction[];
  unreadCount: number;
  onOpenNotifications: () => void;
  onOpenShareDetails: () => void;
  onLogout: () => void;
  onNavigate: (screen: ScreenId) => void;
  onStartFlow: (flow: PaymentFlowType) => void;
  onSelectTransaction: (tx: Transaction) => void;
  onEnableSimpleMode: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  account,
  balanceVisible,
  onToggleBalance,
  transactions,
  unreadCount,
  onOpenNotifications,
  onOpenShareDetails,
  onLogout,
  onNavigate,
  onStartFlow,
  onSelectTransaction,
  onEnableSimpleMode,
}) => {
  const [segment, setSegment] = useState<'recent' | 'flash'>('recent');

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Header */}
      <div
        className="wf-header shrink-0 px-3.5 pt-3.5 pb-3.5 text-white"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('more')}
            aria-label="Open profile and settings"
            className="w-[38px] h-[38px] rounded-full border-2 border-white shrink-0 flex items-center justify-center font-bold text-xs text-[var(--hd)] cursor-pointer"
            style={{ backgroundColor: 'var(--gold)' }}
          >
            TM
          </button>

          <div className="flex-1 min-w-0">
            <small className="block text-[11px] opacity-85 leading-tight">Welcome,</small>
            <b className="block text-[16px] font-bold truncate leading-tight">Truth Myson</b>
            <small className="block text-[11px] opacity-85 leading-tight">
              Last login: 29-11-2026 09:12
            </small>
          </div>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative p-2 rounded-full hover:bg-white/10 active:scale-95 transition cursor-pointer shrink-0"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
                style={{ backgroundColor: 'var(--acc)' }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={onLogout}
            aria-label="Log out"
            className="p-2 rounded-full hover:bg-white/10 active:scale-95 transition cursor-pointer shrink-0"
          >
            <Power className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 mt-3">
          <b className="text-[14px] font-bold">My Accounts</b>
          <button
            type="button"
            onClick={() => onNavigate('accounts')}
            className="text-[12px] underline underline-offset-2 hover:opacity-90 cursor-pointer py-0.5 px-1"
          >
            View Accounts
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-7">
        {/* Account Card */}
        <div
          className="wf-card rounded-2xl px-3.5 py-3 text-center"
          style={{
            backgroundColor: 'var(--phone-card)',
            border: '1px solid var(--phone-line)',
            boxShadow: '0 1px 4px rgba(17, 24, 39, 0.08)',
          }}
        >
          <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--phone-tx)]">
            <span className="truncate font-medium">{account.shortName}</span>
            <span className="font-mono-num text-[var(--phone-mut)] shrink-0">
              {account.maskedNumber}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleBalance}
            aria-label={balanceVisible ? 'Hide balance' : 'Reveal balance'}
            className="mx-auto my-2.5 inline-flex items-center justify-center gap-2 text-[17px] font-bold text-[var(--phone-tx)] tabular-nums px-3 py-1 rounded-lg hover:bg-black/[0.04] active:scale-[0.98] transition cursor-pointer"
          >
            <span>{balanceVisible ? formatGHS(account.balance) : 'GHS XXXX.XX'}</span>
            {balanceVisible ? (
              <Eye className="w-5 h-5 text-[var(--hd)]" />
            ) : (
              <EyeOff className="w-5 h-5 text-[var(--phone-mut)]" />
            )}
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onOpenShareDetails}
              className="flex-1 flex flex-col items-center gap-1 py-1 text-[12px] text-[var(--phone-tx)] rounded-lg hover:bg-black/[0.03] active:scale-95 transition cursor-pointer"
            >
              <span
                className="wf-icon-circle w-[38px] h-[38px] rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--hd)', color: '#ffffff' }}
              >
                <Share2 className="w-4.5 h-4.5" />
              </span>
              <span>Share Details</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('transactions')}
              className="flex-1 flex flex-col items-center gap-1 py-1 text-[12px] text-[var(--phone-tx)] rounded-lg hover:bg-black/[0.03] active:scale-95 transition cursor-pointer"
            >
              <span
                className="wf-icon-circle w-[38px] h-[38px] rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--hd)', color: '#ffffff' }}
              >
                <FileText className="w-4.5 h-4.5" />
              </span>
              <span>Last 10 Transactions</span>
            </button>
          </div>
        </div>

        {/* S1 Simple Mode Switch (NEW) */}
        <button
          type="button"
          onClick={onEnableSimpleMode}
          role="switch"
          aria-checked="false"
          className="wf-card newbox w-full flex items-center gap-2.5 mt-3 px-2.5 py-2 rounded-xl text-left cursor-pointer hover:brightness-[0.98] active:scale-[0.99] transition"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--phone-line)',
          }}
        >
          <div className="flex-1 min-w-0">
            <b className="block text-[14px] font-bold text-[var(--phone-tx)]">
              Simple Mode <em className="newtag not-italic">NEW</em>
            </b>
            <small className="block text-[12px] text-[var(--phone-mut)]">
              Larger text, fewer buttons
            </small>
          </div>
          <span
            aria-hidden="true"
            className="w-[42px] h-[24px] rounded-full bg-[#D1D5DB] relative shrink-0"
          >
            <span className="absolute top-[3px] left-[3px] w-[18px] h-[18px] rounded-full bg-white shadow-xs" />
          </span>
        </button>

        {/* Quick Access */}
        <h4 className="mt-3.5 mb-2 text-[15px] font-bold text-[var(--phone-tx)]">Quick Access</h4>
        <div className="grid grid-cols-4 gap-1 text-center">
          <button
            type="button"
            onClick={() => onStartFlow('transfer')}
            className="flex flex-col items-center gap-1.5 text-[12px] text-[var(--phone-tx)] py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer"
          >
            <span
              className="wf-icon-circle w-[44px] h-[44px] rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: '#ffffff' }}
            >
              <ArrowLeftRight className="w-5 h-5" />
            </span>
            <span className="leading-tight">Transfers</span>
          </button>

          <button
            type="button"
            onClick={() => onStartFlow('bills')}
            className="flex flex-col items-center gap-1.5 text-[12px] text-[var(--phone-tx)] py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer"
          >
            <span
              className="wf-icon-circle w-[44px] h-[44px] rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: '#ffffff' }}
            >
              <ReceiptText className="w-5 h-5" />
            </span>
            <span className="leading-tight">Pay Bills</span>
          </button>

          <button
            type="button"
            onClick={() => onStartFlow('airtime')}
            className="flex flex-col items-center gap-1.5 text-[12px] text-[var(--phone-tx)] py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer"
          >
            <span
              className="wf-icon-circle w-[44px] h-[44px] rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: '#ffffff' }}
            >
              <Smartphone className="w-5 h-5" />
            </span>
            <span className="leading-tight">Buy Airtime</span>
          </button>

          <button
            type="button"
            onClick={() => onStartFlow('momo')}
            className="flex flex-col items-center gap-1.5 text-[12px] text-[var(--phone-tx)] py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer"
          >
            <span
              className="wf-icon-circle w-[44px] h-[44px] rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: '#ffffff' }}
            >
              <Wallet className="w-5 h-5" />
            </span>
            <span className="leading-tight">Mobile Money</span>
          </button>
        </div>

        {/* Recent Activities / GCB Flash Segmented Control */}
        <div className="flex bg-[#E5E7EB] rounded-[20px] p-[3px] mt-3.5 mb-2">
          <button
            type="button"
            onClick={() => setSegment('recent')}
            className={`flex-1 py-1.5 rounded-[16px] text-[12px] font-medium transition cursor-pointer ${
              segment === 'recent' ? 'text-white font-semibold' : 'text-[var(--phone-mut)]'
            }`}
            style={segment === 'recent' ? { backgroundColor: 'var(--hd)' } : undefined}
          >
            Recent Activities
          </button>
          <button
            type="button"
            onClick={() => setSegment('flash')}
            className={`flex-1 py-1.5 rounded-[16px] text-[12px] font-medium transition cursor-pointer ${
              segment === 'flash' ? 'text-white font-semibold' : 'text-[var(--phone-mut)]'
            }`}
            style={segment === 'flash' ? { backgroundColor: 'var(--hd)' } : undefined}
          >
            GCB Flash
          </button>
        </div>

        {segment === 'recent' ? (
          <div>
            {transactions.slice(0, 4).map((tx) => (
              <button
                key={tx.id}
                type="button"
                onClick={() => onSelectTransaction(tx)}
                className="w-full flex items-center justify-between gap-2 py-2.5 text-left text-[13px] border-b border-[var(--phone-line)] hover:bg-black/[0.025] transition cursor-pointer"
              >
                <div className="min-w-0">
                  <b className="block font-semibold text-[var(--phone-tx)] truncate">{tx.title}</b>
                  <small className="block text-[12px] text-[var(--phone-mut)]">{tx.subtitle}</small>
                </div>
                <div className="text-right shrink-0">
                  <b className="block font-bold text-[var(--phone-tx)] tabular-nums">
                    {tx.type === 'credit' ? '+ ' : ''}
                    {formatGHS(tx.amount)}
                  </b>
                  <span
                    className="text-[12px] font-bold"
                    style={{ color: 'var(--phone-ok)' }}
                  >
                    {tx.status}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-2 pt-1">
            {GCB_FLASH_ITEMS.map((item) => (
              <div
                key={item.id}
                className="wf-card rounded-xl p-2.5 bg-white border border-[var(--phone-line)]"
              >
                <b className="block text-[13px] text-[var(--phone-tx)]">{item.title}</b>
                <p className="text-[12px] text-[var(--phone-mut)] mt-0.5 mb-1.5">{item.detail}</p>
                <button
                  type="button"
                  onClick={() => (item.flow ? onStartFlow(item.flow) : onEnableSimpleMode())}
                  className="text-[12px] font-bold underline underline-offset-2 cursor-pointer"
                  style={{ color: 'var(--hd)' }}
                >
                  {item.actionLabel}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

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
        className="wf-header shrink-0 px-3.5 pt-3.5 pb-3 text-white"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-full border-2 border-white shrink-0 flex items-center justify-center font-bold text-xs text-[#1f2a30]"
            style={{ backgroundColor: 'var(--gold)' }}
            aria-hidden="true"
          >
            AM
          </div>
          <div className="flex-1 min-w-0">
            <small className="block text-[11px] opacity-85 leading-tight">Welcome,</small>
            <b className="block text-[15px] font-bold truncate leading-tight">Ama Mensah</b>
            <small className="block text-[10.5px] opacity-80 truncate leading-tight mt-0.5 tabular-nums">
              Last login: 29-11-2026 09:12
            </small>
          </div>
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-white/10 active:scale-95 transition cursor-pointer"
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
            className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center hover:bg-white/10 active:scale-95 transition cursor-pointer"
          >
            <Power className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <b className="text-[14px] font-bold">My Accounts</b>
          <button
            type="button"
            onClick={() => onNavigate('accounts')}
            className="text-[12px] underline underline-offset-2 hover:opacity-90 cursor-pointer py-1 px-1"
          >
            View Accounts
          </button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-6">
        {/* Account Card */}
        <div
          className="wf-card rounded-2xl p-3 text-center shadow-xs"
          style={{
            backgroundColor: 'var(--phone-card)',
            border: '1px solid var(--phone-line)',
          }}
        >
          <div className="flex items-center justify-between gap-2 text-[12.5px] text-[var(--phone-tx)]">
            <span className="truncate font-medium">{account.shortName}</span>
            <span className="font-mono-num shrink-0 text-[var(--phone-mut)]">
              {account.maskedNumber}
            </span>
          </div>

          <button
            type="button"
            onClick={onToggleBalance}
            aria-label={balanceVisible ? 'Hide balance' : 'Reveal balance'}
            className="mx-auto my-2.5 px-3 py-1.5 rounded-lg flex items-center justify-center gap-2 text-[17px] font-bold text-[var(--phone-tx)] hover:bg-black/5 active:scale-[0.98] transition cursor-pointer tabular-nums"
          >
            <span>{balanceVisible ? formatGHS(account.balance) : 'GHS XXXX.XX'}</span>
            {balanceVisible ? (
              <Eye className="w-4.5 h-4.5 text-[var(--phone-mut)]" />
            ) : (
              <EyeOff className="w-4.5 h-4.5 text-[var(--phone-mut)]" />
            )}
          </button>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenShareDetails}
              className="flex flex-col items-center gap-1 py-1.5 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer text-[11.5px] font-medium text-[var(--phone-tx)]"
            >
              <span
                className="wf-icon-circle w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--hd)', color: 'var(--acc)' }}
              >
                <Share2 className="w-4 h-4" />
              </span>
              <span>Share Details</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('transactions')}
              className="flex flex-col items-center gap-1 py-1.5 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer text-[11.5px] font-medium text-[var(--phone-tx)]"
            >
              <span
                className="wf-icon-circle w-9 h-9 rounded-full flex items-center justify-center"
                style={{ backgroundColor: 'var(--hd)', color: 'var(--acc)' }}
              >
                <FileText className="w-4 h-4" />
              </span>
              <span>Last 10 Transactions</span>
            </button>
          </div>
        </div>

        {/* Simple Mode Switch */}
        <button
          type="button"
          onClick={onEnableSimpleMode}
          role="switch"
          aria-checked="false"
          className="wf-card newbox w-full flex items-center gap-2.5 px-3 py-2.5 mt-3 rounded-xl text-left cursor-pointer hover:brightness-[0.98] active:scale-[0.99] transition"
          style={{
            backgroundColor: 'var(--phone-card)',
            border: '1px solid var(--phone-line)',
          }}
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center">
              <b className="text-[13.5px] font-bold text-[var(--phone-tx)]">Simple Mode</b>
              <em className="newtag not-italic">NEW</em>
            </div>
            <small className="block text-[11.5px] text-[var(--phone-mut)]">
              Larger text, fewer buttons
            </small>
          </div>
          <span
            aria-hidden="true"
            className="w-10 h-6 rounded-full bg-[#c5cbd0] relative shrink-0 transition-colors"
          >
            <span className="absolute top-[3px] left-[3px] w-[18px] h-[18px] rounded-full bg-white shadow-xs" />
          </span>
        </button>

        {/* Quick Access */}
        <h4 className="mt-3.5 mb-2 text-[14px] font-bold text-[var(--phone-tx)]">Quick Access</h4>
        <div className="grid grid-cols-4 gap-1 text-center">
          <button
            type="button"
            onClick={() => onStartFlow('transfer')}
            className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer text-[11.5px] font-medium text-[var(--phone-tx)]"
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: 'var(--acc)' }}
            >
              <ArrowLeftRight className="w-4.5 h-4.5" />
            </span>
            <span className="leading-tight">Transfers</span>
          </button>

          <button
            type="button"
            onClick={() => onStartFlow('bills')}
            className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer text-[11.5px] font-medium text-[var(--phone-tx)]"
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: 'var(--acc)' }}
            >
              <ReceiptText className="w-4.5 h-4.5" />
            </span>
            <span className="leading-tight">Pay Bills</span>
          </button>

          <button
            type="button"
            onClick={() => onStartFlow('airtime')}
            className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer text-[11.5px] font-medium text-[var(--phone-tx)]"
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: 'var(--acc)' }}
            >
              <Smartphone className="w-4.5 h-4.5" />
            </span>
            <span className="leading-tight">Buy Airtime</span>
          </button>

          <button
            type="button"
            onClick={() => onStartFlow('momo')}
            className="flex flex-col items-center gap-1.5 py-1 rounded-xl hover:bg-black/[0.03] active:scale-95 transition cursor-pointer text-[11.5px] font-medium text-[var(--phone-tx)]"
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'var(--hd)', color: 'var(--acc)' }}
            >
              <Wallet className="w-4.5 h-4.5" />
            </span>
            <span className="leading-tight">Mobile Money</span>
          </button>
        </div>

        {/* Segmented Control */}
        <div
          className="grid grid-cols-2 p-1 rounded-full mt-3.5 mb-2"
          style={{ backgroundColor: '#dde0e3' }}
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={segment === 'recent'}
            onClick={() => setSegment('recent')}
            className={`py-1.5 px-2 rounded-full text-[12px] font-semibold transition cursor-pointer whitespace-nowrap ${
              segment === 'recent'
                ? 'text-white shadow-xs'
                : 'text-[var(--phone-mut)] hover:text-[var(--phone-tx)]'
            }`}
            style={segment === 'recent' ? { backgroundColor: 'var(--hd)' } : undefined}
          >
            Recent Activities
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={segment === 'flash'}
            onClick={() => setSegment('flash')}
            className={`py-1.5 px-2 rounded-full text-[12px] font-semibold transition cursor-pointer whitespace-nowrap ${
              segment === 'flash'
                ? 'text-white shadow-xs'
                : 'text-[var(--phone-mut)] hover:text-[var(--phone-tx)]'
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
                className="w-full flex items-center justify-between gap-2 py-2.5 px-1 text-left border-b border-[var(--phone-line)] hover:bg-black/[0.025] transition cursor-pointer"
              >
                <div className="min-w-0">
                  <b className="block text-[13px] font-semibold text-[var(--phone-tx)] truncate">
                    {tx.title}
                  </b>
                  <small className="block text-[11.5px] text-[var(--phone-mut)]">
                    {tx.subtitle}
                  </small>
                </div>
                <div className="text-right shrink-0">
                  <b className="block text-[13px] font-bold text-[var(--phone-tx)] tabular-nums">
                    {tx.type === 'credit' ? '+ ' : ''}
                    {formatGHS(tx.amount)}
                  </b>
                  <span
                    className="text-[11px] font-bold"
                    style={{ color: 'var(--phone-ok)' }}
                  >
                    {tx.status}
                  </span>
                </div>
              </button>
            ))}
            <button
              type="button"
              onClick={() => onNavigate('transactions')}
              className="w-full mt-2 py-2 text-[12px] font-semibold text-[var(--hd)] hover:underline cursor-pointer"
            >
              View all {transactions.length} transactions
            </button>
          </div>
        ) : (
          <div className="space-y-2 mt-1">
            {GCB_FLASH_ITEMS.map((item) => (
              <div
                key={item.id}
                className="wf-card rounded-xl p-2.5"
                style={{
                  backgroundColor: 'var(--phone-card)',
                  border: '1px solid var(--phone-line)',
                }}
              >
                <b className="block text-[13px] font-bold text-[var(--phone-tx)]">{item.title}</b>
                <p className="text-[11.5px] text-[var(--phone-mut)] mt-0.5 mb-2">{item.detail}</p>
                <button
                  type="button"
                  onClick={() => {
                    if (item.flow) {
                      onStartFlow(item.flow);
                    } else {
                      onEnableSimpleMode();
                    }
                  }}
                  className="text-[12px] font-bold underline underline-offset-2 cursor-pointer"
                  style={{ color: 'var(--accd)' }}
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

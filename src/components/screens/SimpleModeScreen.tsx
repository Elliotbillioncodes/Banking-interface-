import React, { useState } from 'react';
import { ArrowLeftRight, Banknote, ReceiptText, Wallet } from 'lucide-react';
import { formatGHS } from '../../data/mockBanking';
import { BankAccount, PaymentFlowType } from '../../types/banking';

interface SimpleModeScreenProps {
  account: BankAccount;
  onExitSimpleMode: () => void;
  onStartSimpleFlow: (flow: PaymentFlowType) => void;
  onBalanceChecked: () => void;
}

export const SimpleModeScreen: React.FC<SimpleModeScreenProps> = ({
  account,
  onExitSimpleMode,
  onStartSimpleFlow,
  onBalanceChecked,
}) => {
  const [showBalance, setShowBalance] = useState(false);

  const handleCheckBalance = () => {
    setShowBalance((prev) => !prev);
    onBalanceChecked();
  };

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Slim High-Contrast Header */}
      <div
        className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center justify-between gap-2"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <div className="flex items-center min-w-0">
          <b className="text-[19px] font-extrabold truncate">Simple Mode</b>
          <em className="newtag not-italic">NEW</em>
        </div>
        <button
          type="button"
          onClick={onExitSimpleMode}
          className="text-[13px] font-semibold underline underline-offset-2 text-white hover:opacity-90 py-1.5 px-2 cursor-pointer shrink-0"
        >
          Standard view
        </button>
      </div>

      {/* Large Print Body */}
      <div className="flex-1 overflow-y-auto phone-scroll p-3.5 pb-6">
        <div className="text-[21px] font-extrabold text-[var(--phone-tx)] mt-0.5 mb-2.5">
          Hello, Truth
        </div>

        <div
          className="wf-card rounded-2xl p-3.5 text-center mb-3 tabular-nums"
          style={{
            backgroundColor: '#ffffff',
            border: '3px solid #1f2a30',
          }}
        >
          {showBalance ? (
            <div>
              <span className="block text-[12px] font-bold text-[#55636b] uppercase tracking-wide">
                Available Balance
              </span>
              <span className="block text-[24px] font-extrabold text-[#111111] mt-0.5">
                {formatGHS(account.balance)}
              </span>
              <span className="block text-[12px] text-[#55636b] mt-0.5">
                {account.maskedNumber} · Tap Check balance to hide
              </span>
            </div>
          ) : (
            <span className="text-[19px] font-extrabold text-[#1f2a30]">
              Tap “Check balance”
            </span>
          )}
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={handleCheckBalance}
            className="wf-card newbox w-full min-h-[68px] flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[19px] font-extrabold text-[#111111] active:scale-[0.98] transition cursor-pointer"
            style={{ backgroundColor: '#ffffff', border: '3px solid #1f2a30' }}
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--acc)', color: '#111111' }}
            >
              <Wallet className="w-6 h-6" />
            </span>
            <span>{showBalance ? 'Hide balance' : 'Check balance'}</span>
          </button>

          <button
            type="button"
            onClick={() => onStartSimpleFlow('transfer')}
            className="wf-card newbox w-full min-h-[68px] flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[19px] font-extrabold text-[#111111] active:scale-[0.98] transition cursor-pointer"
            style={{ backgroundColor: '#ffffff', border: '3px solid #1f2a30' }}
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--acc)', color: '#111111' }}
            >
              <ArrowLeftRight className="w-6 h-6" />
            </span>
            <span>Send money</span>
          </button>

          <button
            type="button"
            onClick={() => onStartSimpleFlow('bills')}
            className="wf-card newbox w-full min-h-[68px] flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[19px] font-extrabold text-[#111111] active:scale-[0.98] transition cursor-pointer"
            style={{ backgroundColor: '#ffffff', border: '3px solid #1f2a30' }}
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--acc)', color: '#111111' }}
            >
              <ReceiptText className="w-6 h-6" />
            </span>
            <span>Pay bills</span>
          </button>

          <button
            type="button"
            onClick={() => onStartSimpleFlow('cardless')}
            className="wf-card newbox w-full min-h-[68px] flex items-center gap-3.5 px-3.5 py-2.5 rounded-2xl text-left text-[19px] font-extrabold text-[#111111] active:scale-[0.98] transition cursor-pointer"
            style={{ backgroundColor: '#ffffff', border: '3px solid #1f2a30' }}
          >
            <span
              className="wf-icon-circle w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--acc)', color: '#111111' }}
            >
              <Banknote className="w-6 h-6" />
            </span>
            <span>Cash without a card</span>
          </button>
        </div>
      </div>
    </div>
  );
};

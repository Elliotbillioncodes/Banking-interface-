import React from 'react';
import {
  Banknote,
  ChevronRight,
  Globe,
  Landmark,
  ReceiptText,
  Search,
  Smartphone,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import { PAYMENT_CATALOG } from '../../data/mockBanking';
import { PaymentFlowType, PaymentItem } from '../../types/banking';

interface PaymentsScreenProps {
  query: string;
  onQueryChange: (q: string) => void;
  onSelectPayment: (flow: PaymentFlowType) => void;
}

const GROUPS: PaymentItem['group'][] = [
  'Airtime and data',
  'Bills and fees',
  'Cash and cross-border',
];

function renderPaymentIcon(icon: PaymentItem['icon']) {
  switch (icon) {
    case 'phone':
      return <Smartphone className="w-4.5 h-4.5" />;
    case 'wifi':
      return <Wifi className="w-4.5 h-4.5" />;
    case 'bolt':
      return <Zap className="w-4.5 h-4.5" />;
    case 'receipt':
      return <ReceiptText className="w-4.5 h-4.5" />;
    case 'landmark':
      return <Landmark className="w-4.5 h-4.5" />;
    case 'banknote':
      return <Banknote className="w-4.5 h-4.5" />;
    case 'globe':
      return <Globe className="w-4.5 h-4.5" />;
  }
}

export const PaymentsScreen: React.FC<PaymentsScreenProps> = ({
  query,
  onQueryChange,
  onSelectPayment,
}) => {
  const normalized = query.trim().toLowerCase();
  const filtered = PAYMENT_CATALOG.filter(
    (item) =>
      !normalized ||
      item.title.toLowerCase().includes(normalized) ||
      item.subtitle.toLowerCase().includes(normalized) ||
      item.searchKeywords.toLowerCase().includes(normalized)
  );

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Slim Header */}
      <div
        className="wf-header shrink-0 px-3.5 py-3 text-white flex items-center"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <b className="text-[18px] font-bold">Payments</b>
        <em className="newtag not-italic">NEW</em>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-7">
        {/* Live Search */}
        <div
          className="wf-card newbox flex items-center gap-2 rounded-xl px-2.5 py-2 mb-1.5"
          style={{
            backgroundColor: '#ffffff',
            border: '1.5px solid #cbd5e1',
          }}
        >
          <Search className="w-4.5 h-4.5 text-[var(--phone-mut)] shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search payments"
            aria-label="Search payments"
            className="w-full bg-transparent text-[15px] text-[var(--phone-tx)] placeholder:text-[#9ca3af] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="p-1 rounded-full hover:bg-black/5 text-[var(--phone-mut)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Grouped Catalog */}
        {filtered.length === 0 ? (
          <div className="text-center py-8 px-3 text-[var(--phone-mut)]">
            <p className="text-[14px]">No payment matches “{query}”.</p>
            <button
              type="button"
              onClick={() => onQueryChange('')}
              className="mt-2 text-[13px] font-bold underline cursor-pointer text-[var(--phone-tx)]"
            >
              Clear search
            </button>
          </div>
        ) : (
          GROUPS.map((groupName) => {
            const items = filtered.filter((i) => i.group === groupName);
            if (items.length === 0) return null;
            return (
              <div key={groupName}>
                <div className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[var(--phone-mut)] mt-3.5 mb-1.5 px-0.5">
                  {groupName}
                </div>
                <div className="space-y-1.5">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectPayment(item.id)}
                      className="wf-card w-full flex items-center gap-2.5 p-2.5 rounded-xl text-left hover:brightness-[0.985] active:scale-[0.99] transition cursor-pointer"
                      style={{
                        backgroundColor: 'var(--phone-card)',
                        border: '1px solid var(--phone-line)',
                      }}
                    >
                      <span
                        className="wf-icon-circle w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{ backgroundColor: 'var(--hd)', color: '#ffffff' }}
                      >
                        {renderPaymentIcon(item.icon)}
                      </span>
                      <span className="flex-1 min-w-0">
                        <b className="block text-[14.5px] font-bold text-[var(--phone-tx)] truncate">
                          {item.title}
                        </b>
                        <small className="block text-[12.5px] text-[#3d4a52] truncate">
                          {item.subtitle}
                        </small>
                      </span>
                      <ChevronRight className="w-4.5 h-4.5 text-[#7a858b] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

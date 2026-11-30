import React, { useMemo, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, ChevronLeft, PieChart } from 'lucide-react';
import { formatGHS } from '../../data/mockBanking';
import { Transaction } from '../../types/banking';

export interface CategoryBreakdown {
  category: string;
  amount: number;
  count: number;
  percent: number;
  color: string;
}

export interface SpendingSummary {
  totalSpent: number;
  totalIncome: number;
  debitCount: number;
  creditCount: number;
  categories: CategoryBreakdown[];
}

const CATEGORY_COLORS = [
  '#22459B', // Royal Blue
  '#EC6816', // Vibrant Orange
  '#168F43', // Emerald Green
  '#3B82F6', // Bright Blue
  '#F59E0B', // Warm Amber
  '#6B7280', // Cool Grey
];

export function computeSpendingSummary(transactions: Transaction[]): SpendingSummary {
  const debits = transactions.filter((t) => t.type === 'debit');
  const credits = transactions.filter((t) => t.type === 'credit');

  const totalSpent = debits.reduce((sum, t) => sum + t.amount, 0);
  const totalIncome = credits.reduce((sum, t) => sum + t.amount, 0);

  const map = new Map<string, { amount: number; count: number }>();
  for (const tx of debits) {
    const existing = map.get(tx.category) ?? { amount: 0, count: 0 };
    map.set(tx.category, {
      amount: existing.amount + tx.amount,
      count: existing.count + 1,
    });
  }

  const categories = Array.from(map.entries())
    .sort((a, b) => b[1].amount - a[1].amount)
    .map(([category, info], idx) => ({
      category,
      amount: info.amount,
      count: info.count,
      percent: totalSpent > 0 ? Math.round((info.amount / totalSpent) * 100) : 0,
      color: CATEGORY_COLORS[idx % CATEGORY_COLORS.length],
    }));

  return {
    totalSpent,
    totalIncome,
    debitCount: debits.length,
    creditCount: credits.length,
    categories,
  };
}

interface TransactionAnalysisScreenProps {
  transactions: Transaction[];
  onBack: () => void;
  onSelectTransaction: (tx: Transaction) => void;
}

export const TransactionAnalysisScreen: React.FC<TransactionAnalysisScreenProps> = ({
  transactions,
  onBack,
  onSelectTransaction,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const summary = useMemo(() => computeSpendingSummary(transactions), [transactions]);

  const debitTransactions = useMemo(
    () =>
      transactions.filter(
        (t) => t.type === 'debit' && (!selectedCategory || t.category === selectedCategory)
      ),
    [transactions, selectedCategory]
  );

  // Donut geometry
  const radius = 46;
  const circumference = 2 * Math.PI * radius;

  const segments = useMemo(() => {
    let accumulated = 0;
    return summary.categories.map((cat) => {
      const fraction = summary.totalSpent > 0 ? cat.amount / summary.totalSpent : 0;
      const dashLength = fraction * circumference;
      const dashOffset = -accumulated * circumference;
      accumulated += fraction;
      return {
        ...cat,
        dashLength,
        dashOffset,
      };
    });
  }, [summary, circumference]);

  const activeCategoryData = selectedCategory
    ? summary.categories.find((c) => c.category === selectedCategory) ?? null
    : null;

  return (
    <div className="flex flex-col flex-1 min-h-0">
      {/* Slim Header matching Payments / Flow screens */}
      <div
        className="wf-header shrink-0 px-3 py-3 text-white flex items-center gap-2"
        style={{ backgroundColor: 'var(--hd)' }}
      >
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to More"
          className="min-w-[36px] min-h-[36px] -ml-1 rounded-full flex items-center justify-center hover:bg-white/10 active:scale-95 transition cursor-pointer"
        >
          <ChevronLeft className="w-5.5 h-5.5" />
        </button>
        <div className="min-w-0 flex-1">
          <b className="text-[17px] font-bold block truncate">Transaction Analysis</b>
        </div>
        <span className="text-[11.5px] opacity-85 shrink-0">Nov 2026</span>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto phone-scroll p-3 pb-7 space-y-3">
        {/* Cashflow Summary Strip */}
        <div className="grid grid-cols-2 gap-2">
          <div
            className="wf-card rounded-xl p-2.5"
            style={{
              backgroundColor: 'var(--phone-card)',
              border: '1px solid var(--phone-line)',
            }}
          >
            <div className="flex items-center gap-1 text-[11px] font-semibold text-[var(--phone-mut)]">
              <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accd)]" />
              <span>Total Spent</span>
            </div>
            <b className="block text-[16px] font-extrabold text-[var(--phone-tx)] mt-0.5 tabular-nums">
              {formatGHS(summary.totalSpent)}
            </b>
            <small className="text-[11px] text-[var(--phone-mut)]">
              {summary.debitCount} outgoing
            </small>
          </div>

          <div
            className="wf-card rounded-xl p-2.5"
            style={{
              backgroundColor: 'var(--phone-card)',
              border: '1px solid var(--phone-line)',
            }}
          >
            <div className="flex items-center gap-1 text-[11px] font-semibold text-[var(--phone-mut)]">
              <ArrowDownLeft className="w-3.5 h-3.5 text-[var(--phone-ok)]" />
              <span>Money In</span>
            </div>
            <b className="block text-[16px] font-extrabold text-[var(--phone-ok)] mt-0.5 tabular-nums">
              {formatGHS(summary.totalIncome)}
            </b>
            <small className="text-[11px] text-[var(--phone-mut)]">
              {summary.creditCount} credit
            </small>
          </div>
        </div>

        {/* SVG Donut Chart Card */}
        <div
          className="wf-card rounded-2xl p-3.5"
          style={{
            backgroundColor: 'var(--phone-card)',
            border: '1px solid var(--phone-line)',
          }}
        >
          <div className="flex items-center justify-between mb-2">
            <b className="text-[13.5px] font-bold text-[var(--phone-tx)]">
              Spending by category
            </b>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-[12px] font-bold underline cursor-pointer text-[var(--hd)]"
              >
                Show all
              </button>
            )}
          </div>

          {summary.categories.length === 0 ? (
            <div className="py-6 text-center text-[13px] text-[var(--phone-mut)]">
              <PieChart className="w-7 h-7 mx-auto mb-1.5 opacity-60" />
              No outgoing spending recorded yet.
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {/* Donut Ring */}
              <div className="relative w-[116px] h-[116px] shrink-0">
                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    fill="none"
                    stroke="#eceff1"
                    strokeWidth="14"
                  />
                  {segments.map((seg) => {
                    const isDimmed = selectedCategory !== null && selectedCategory !== seg.category;
                    return (
                      <circle
                        key={seg.category}
                        cx="60"
                        cy="60"
                        r={radius}
                        fill="none"
                        stroke={seg.color}
                        strokeWidth={selectedCategory === seg.category ? 17 : 14}
                        strokeDasharray={`${Math.max(0, seg.dashLength - 1.5)} ${circumference}`}
                        strokeDashoffset={seg.dashOffset}
                        opacity={isDimmed ? 0.3 : 1}
                        className="transition-all duration-200 cursor-pointer"
                        onClick={() =>
                          setSelectedCategory((prev) =>
                            prev === seg.category ? null : seg.category
                          )
                        }
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-2">
                  <span className="text-[10px] font-semibold text-[var(--phone-mut)] leading-tight truncate max-w-[78px]">
                    {activeCategoryData ? activeCategoryData.category : 'Outflow'}
                  </span>
                  <b className="text-[12.5px] font-extrabold text-[var(--phone-tx)] tabular-nums leading-tight mt-0.5">
                    {formatGHS(activeCategoryData ? activeCategoryData.amount : summary.totalSpent)}
                  </b>
                </div>
              </div>

              {/* Compact Category Legend */}
              <div className="flex-1 min-w-0 space-y-1.5">
                {summary.categories.slice(0, 5).map((cat) => {
                  const selected = selectedCategory === cat.category;
                  return (
                    <button
                      key={cat.category}
                      type="button"
                      onClick={() =>
                        setSelectedCategory((prev) =>
                          prev === cat.category ? null : cat.category
                        )
                      }
                      className={`w-full flex items-center justify-between gap-1.5 px-1.5 py-1 rounded-lg text-left transition cursor-pointer ${
                        selected ? 'bg-[#EFF6FF]' : 'hover:bg-black/[0.03]'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-xs shrink-0"
                          style={{ backgroundColor: cat.color }}
                        />
                        <span className="text-[12px] font-medium text-[var(--phone-tx)] truncate">
                          {cat.category}
                        </span>
                      </span>
                      <span className="text-[11.5px] font-bold text-[var(--phone-mut)] tabular-nums shrink-0">
                        {cat.percent}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Category Breakdown Bars */}
        <div>
          <div className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#3d4a52] mt-1 mb-1.5 px-0.5">
            Category Breakdown
          </div>
          <div className="space-y-1.5">
            {summary.categories.map((cat) => {
              const selected = selectedCategory === cat.category;
              return (
                <button
                  key={cat.category}
                  type="button"
                  onClick={() =>
                    setSelectedCategory((prev) => (prev === cat.category ? null : cat.category))
                  }
                  className="wf-card w-full p-2.5 rounded-xl text-left transition cursor-pointer"
                  style={{
                    backgroundColor: 'var(--phone-card)',
                    border: selected ? '1.5px solid var(--hd)' : '1px solid var(--phone-line)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: cat.color }}
                      />
                      <b className="text-[var(--phone-tx)] truncate">{cat.category}</b>
                      <span className="text-[11.5px] text-[var(--phone-mut)] shrink-0">
                        · {cat.count} {cat.count === 1 ? 'tx' : 'txs'}
                      </span>
                    </span>
                    <b className="text-[var(--phone-tx)] tabular-nums shrink-0">
                      {formatGHS(cat.amount)}
                    </b>
                  </div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-[#eaedef] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(4, cat.percent)}%`,
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Matching Outgoing Transactions */}
        <div>
          <div className="text-[11.5px] font-bold tracking-[0.04em] uppercase text-[#3d4a52] mt-1 mb-1.5 px-0.5">
            {selectedCategory ? `${selectedCategory} Transactions` : 'Recent Outgoing Activity'}
          </div>
          <div
            className="wf-card rounded-xl px-3 divide-y divide-[var(--phone-line)]"
            style={{
              backgroundColor: 'var(--phone-card)',
              border: '1px solid var(--phone-line)',
            }}
          >
            {debitTransactions.map((tx) => (
              <button
                key={tx.id}
                type="button"
                onClick={() => onSelectTransaction(tx)}
                className="w-full flex items-center justify-between gap-2 py-2.5 text-left hover:bg-black/[0.02] cursor-pointer"
              >
                <div className="min-w-0">
                  <b className="block text-[13px] font-semibold text-[var(--phone-tx)] truncate">
                    {tx.title}
                  </b>
                  <small className="block text-[11.5px] text-[var(--phone-mut)] truncate">
                    {tx.date} · {tx.category}
                  </small>
                </div>
                <b className="text-[13px] font-bold text-[var(--phone-tx)] tabular-nums shrink-0">
                  {formatGHS(tx.amount)}
                </b>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

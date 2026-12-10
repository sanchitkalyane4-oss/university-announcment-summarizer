import { useMemo, useState } from 'react';
import { formatCurrency } from '../data/seedData';
import { CategoryDefinition, Transaction } from '../types/ledger';

interface CategoryBreakdownProps {
  transactions: Transaction[];
  categories: CategoryDefinition[];
  onSelectCategory: (category: string) => void;
}

export function CategoryBreakdownChart({
  transactions,
  categories,
  onSelectCategory,
}: CategoryBreakdownProps) {
  const breakdown = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const total = expenses.reduce((sum, t) => sum + t.amount, 0);
    const map = new Map<string, { amount: number; count: number }>();

    for (const tx of expenses) {
      const existing = map.get(tx.category) ?? { amount: 0, count: 0 };
      map.set(tx.category, {
        amount: existing.amount + tx.amount,
        count: existing.count + 1,
      });
    }

    const colorLookup = new Map(categories.map((c) => [c.name, c.color]));

    return {
      total,
      items: Array.from(map.entries())
        .map(([category, data]) => ({
          category,
          amount: data.amount,
          count: data.count,
          share: total > 0 ? (data.amount / total) * 100 : 0,
          color: colorLookup.get(category) ?? '#334155',
        }))
        .sort((a, b) => b.amount - a.amount),
    };
  }, [transactions, categories]);

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">Spending by Category</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a category to inspect matching ledger entries
            </p>
          </div>
          <span className="font-mono text-sm font-medium text-slate-900 tabular-nums shrink-0">
            {formatCurrency(breakdown.total)}
          </span>
        </div>

        {breakdown.items.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-slate-500">No expenses recorded in this period.</p>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {breakdown.items.slice(0, 6).map((item) => (
              <button
                key={item.category}
                type="button"
                onClick={() => onSelectCategory(item.category)}
                className="w-full text-left py-3 first:pt-1 last:pb-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-md transition-colors hover:bg-slate-50/80 px-1.5 -mx-1.5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="text-sm font-medium text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                      {item.category}
                    </span>
                    <span className="text-xs text-slate-400 shrink-0">
                      {item.count} {item.count === 1 ? 'entry' : 'entries'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3 shrink-0 font-mono tabular-nums">
                    <span className="text-xs text-slate-500">{item.share.toFixed(1)}%</span>
                    <span className="text-sm font-medium text-slate-900 w-24 text-right">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>
                </div>
                <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-200"
                    style={{
                      width: `${Math.max(item.share, 2)}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

interface CashFlowChartProps {
  transactions: Transaction[];
  selectedMonth: string;
}

interface BucketPoint {
  key: string;
  label: string;
  fullLabel: string;
  income: number;
  expense: number;
}

export function CashFlowTimelineChart({ transactions, selectedMonth }: CashFlowChartProps) {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const series = useMemo<BucketPoint[]>(() => {
    const map = new Map<string, { income: number; expense: number }>();

    for (const tx of transactions) {
      const bucketKey = selectedMonth === 'all' ? tx.date.slice(0, 7) : tx.date;
      const prev = map.get(bucketKey) ?? { income: 0, expense: 0 };
      if (tx.type === 'income') {
        prev.income += tx.amount;
      } else {
        prev.expense += tx.amount;
      }
      map.set(bucketKey, prev);
    }

    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-10)
      .map(([key, values]) => {
        if (selectedMonth === 'all') {
          const [y, m] = key.split('-').map(Number);
          const dt = new Date(y, (m || 1) - 1, 1);
          return {
            key,
            label: new Intl.DateTimeFormat('en-US', { month: 'short' }).format(dt),
            fullLabel: new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(dt),
            income: values.income,
            expense: values.expense,
          };
        }
        const [y, m, d] = key.split('-').map(Number);
        const dt = new Date(y, (m || 1) - 1, d || 1);
        return {
          key,
          label: new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(dt),
          fullLabel: new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }).format(dt),
          income: values.income,
          expense: values.expense,
        };
      });
  }, [transactions, selectedMonth]);

  const maxValue = useMemo(() => {
    const peak = series.reduce((m, pt) => Math.max(m, pt.income, pt.expense), 0);
    return peak > 0 ? peak : 100;
  }, [series]);

  const activePoint =
    series.find((p) => p.key === hoveredKey) ?? series[series.length - 1] ?? null;

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {selectedMonth === 'all' ? 'Monthly Cash Flow' : 'Daily Cash Flow'}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Income compared against expenses across active dates
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
            Income
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-slate-900" aria-hidden="true" />
            Expenses
          </span>
        </div>
      </div>

      {series.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-sm text-slate-500">Add transactions to visualize cash flow trends.</p>
        </div>
      ) : (
        <div className="mt-4">
          {activePoint && (
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 text-xs">
              <span className="font-medium text-slate-700">{activePoint.fullLabel}</span>
              <div className="flex items-center gap-4 font-mono tabular-nums">
                <span className="text-emerald-700">
                  In {formatCurrency(activePoint.income)}
                </span>
                <span className="text-slate-900">
                  Out {formatCurrency(activePoint.expense)}
                </span>
                <span
                  className={
                    activePoint.income - activePoint.expense >= 0
                      ? 'text-emerald-700 font-medium'
                      : 'text-red-600 font-medium'
                  }
                >
                  Net {formatCurrency(activePoint.income - activePoint.expense, { showSign: true })}
                </span>
              </div>
            </div>
          )}

          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 560 210"
              className="w-full h-52 min-w-[320px]"
              role="img"
              aria-label="Income versus expenses bar chart"
            >
              {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
                const y = 176 - ratio * 156;
                const val = Math.round(maxValue * ratio);
                return (
                  <g key={ratio}>
                    <line
                      x1="48"
                      y1={y}
                      x2="552"
                      y2={y}
                      stroke="#F1F5F9"
                      strokeWidth="1"
                    />
                    <text
                      x="42"
                      y={y + 4}
                      textAnchor="end"
                      className="fill-slate-400 text-[10px] font-mono"
                    >
                      {val >= 1000 ? `$${(val / 1000).toFixed(1)}k` : `$${val}`}
                    </text>
                  </g>
                );
              })}

              {series.map((pt, idx) => {
                const slotWidth = 500 / Math.max(series.length, 1);
                const centerX = 52 + idx * slotWidth + slotWidth / 2;
                const barWidth = Math.min(20, Math.max(10, slotWidth * 0.28));
                const incomeH = (pt.income / maxValue) * 156;
                const expenseH = (pt.expense / maxValue) * 156;
                const isSelected = activePoint?.key === pt.key;

                return (
                  <g
                    key={pt.key}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredKey(pt.key)}
                    onFocus={() => setHoveredKey(pt.key)}
                    tabIndex={0}
                  >
                    {isSelected && (
                      <rect
                        x={centerX - slotWidth / 2 + 2}
                        y={16}
                        width={slotWidth - 4}
                        height={160}
                        rx="4"
                        fill="#F8FAFC"
                      />
                    )}
                    <rect
                      x={centerX - barWidth - 2}
                      y={176 - incomeH}
                      width={barWidth}
                      height={Math.max(incomeH, pt.income > 0 ? 3 : 0)}
                      rx="2"
                      fill="#16A34A"
                      opacity={isSelected ? 1 : 0.85}
                    />
                    <rect
                      x={centerX + 2}
                      y={176 - expenseH}
                      width={barWidth}
                      height={Math.max(expenseH, pt.expense > 0 ? 3 : 0)}
                      rx="2"
                      fill="#0F172A"
                      opacity={isSelected ? 1 : 0.85}
                    />
                    <text
                      x={centerX}
                      y={198}
                      textAnchor="middle"
                      className={`text-[10px] ${
                        isSelected ? 'fill-slate-900 font-semibold' : 'fill-slate-500'
                      }`}
                    >
                      {pt.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}
    </section>
  );
}

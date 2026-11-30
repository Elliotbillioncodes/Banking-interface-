import React from 'react';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { PrototypeTasksState, ScreenId } from '../types/banking';

interface PrototypeSidebarProps {
  currentScreen: ScreenId;
  timeoutOpen: boolean;
  highlightChanges: boolean;
  wireframeMode: boolean;
  simulateNextFailure: boolean;
  tasks: PrototypeTasksState;
  onJumpToScreen: (
    target: 'login' | 'home' | 'payments' | 'data' | 'error' | 'receipt' | 'simple' | 'timeout'
  ) => void;
  onToggleHighlight: () => void;
  onToggleWireframe: () => void;
  onToggleSimulateFailure: () => void;
  onResetDemo: () => void;
}

const SCREEN_JUMPS: Array<{
  id: 'home' | 'payments' | 'data' | 'error' | 'receipt' | 'simple' | 'timeout' | 'login';
  label: string;
  caption: string;
}> = [
  { id: 'home', label: 'S1 · Home', caption: 'Account balance, Simple Mode switch & Quick Access' },
  { id: 'payments', label: 'S2 · Payments', caption: 'Search box & 3 grouped categories' },
  { id: 'data', label: 'S3 · Buy Data Bundle', caption: 'Visible fields & sticky total bar' },
  { id: 'error', label: 'S4 · Payment not confirmed', caption: 'Clear error recovery & Retry' },
  { id: 'receipt', label: 'S5 · Payment successful', caption: 'Confirmation with short receipt' },
  { id: 'simple', label: 'S6 · Simple Mode', caption: 'High-contrast large-print layout' },
  { id: 'timeout', label: 'S7 · Session timeout warning', caption: '15s safety countdown modal' },
  { id: 'login', label: 'Login screen', caption: 'PIN & biometric quick unlock' },
];

export const PrototypeSidebar: React.FC<PrototypeSidebarProps> = ({
  currentScreen,
  timeoutOpen,
  highlightChanges,
  wireframeMode,
  simulateNextFailure,
  tasks,
  onJumpToScreen,
  onToggleHighlight,
  onToggleWireframe,
  onToggleSimulateFailure,
  onResetDemo,
}) => {
  const completedCount = Object.values(tasks).filter(Boolean).length;

  const taskItems: Array<{ done: boolean; text: string }> = [
    { done: tasks.revealedBalance, text: 'Reveal Truth’s balance on Home' },
    { done: tasks.usedSimpleMode, text: 'Try Simple Mode & check balance' },
    { done: tasks.searchedPayments, text: 'Search inside grouped Payments' },
    { done: tasks.completedPayment, text: 'Complete a payment or data bundle' },
    { done: tasks.testedRetryFlow, text: 'Test payment failure & Retry recovery' },
    { done: tasks.testedTimeoutModal, text: 'Preview S7 session timeout warning' },
  ];

  const isJumpActive = (id: (typeof SCREEN_JUMPS)[number]['id']) => {
    if (id === 'timeout') return timeoutOpen;
    if (timeoutOpen) return false;
    if (id === 'data') return currentScreen === 'flow';
    return currentScreen === id;
  };

  return (
    <aside className="w-full lg:w-[400px] xl:w-[430px] shrink-0 space-y-5">
      {/* Jump to Screen */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-[16px] font-bold text-[var(--ink)]">Jump to Screen</h2>
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[var(--mut)] hover:text-[var(--ink)] cursor-pointer py-1 px-2 rounded-lg hover:bg-black/5 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset demo
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
          {SCREEN_JUMPS.map((item) => {
            const active = isJumpActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onJumpToScreen(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition cursor-pointer ${
                  active
                    ? 'border-[var(--slate)] bg-[#EFF6FF]'
                    : 'border-[var(--line)] bg-[var(--surface)] hover:border-[var(--slate)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-bold text-[var(--ink)]">{item.label}</span>
                  {active && (
                    <span className="text-[11px] font-bold text-[var(--slate)]">Active</span>
                  )}
                </div>
                <span className="block text-[12px] text-[var(--mut)] mt-0.5">{item.caption}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Inspection Controls */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5 space-y-3">
        <h2 className="text-[16px] font-bold text-[var(--ink)]">Prototype Options</h2>

        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={highlightChanges}
            onChange={onToggleHighlight}
            className="mt-0.5 w-4 h-4 accent-[#EC6816] cursor-pointer"
          />
          <div>
            <span className="block text-[13.5px] font-semibold text-[var(--ink)]">
              Highlight NEW redesign changes
            </span>
            <span className="block text-[12px] text-[var(--mut)]">
              Outlines Simple Mode, grouped search, sticky total, and timeout modal
            </span>
          </div>
        </label>

        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={wireframeMode}
            onChange={onToggleWireframe}
            className="mt-0.5 w-4 h-4 accent-[#22459B] cursor-pointer"
          />
          <div>
            <span className="block text-[13.5px] font-semibold text-[var(--ink)]">
              Wireframe inspection mode
            </span>
            <span className="block text-[12px] text-[var(--mut)]">
              View the live interactive flows in low-fidelity wireframe styling
            </span>
          </div>
        </label>

        <label className="flex items-start gap-3 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={simulateNextFailure}
            onChange={onToggleSimulateFailure}
            className="mt-0.5 w-4 h-4 accent-[#EC6816] cursor-pointer"
          />
          <div>
            <span className="block text-[13.5px] font-semibold text-[var(--ink)]">
              Simulate network drop on next payment
            </span>
            <span className="block text-[12px] text-[var(--mut)]">
              Triggers S4 (“We could not confirm this payment”) so you can test Retry
            </span>
          </div>
        </label>
      </section>

      {/* Walkthrough Checklist */}
      <section className="bg-[var(--surface)] border border-[var(--line)] rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-[16px] font-bold text-[var(--ink)]">Guided Walkthrough</h2>
          <span className="text-[12.5px] font-bold text-[var(--ok)] tabular-nums">
            {completedCount} of {taskItems.length} tried
          </span>
        </div>

        <ul className="space-y-2.5">
          {taskItems.map((item) => (
            <li key={item.text} className="flex items-center gap-2.5 text-[13.5px]">
              {item.done ? (
                <CheckCircle2 className="w-4.5 h-4.5 text-[var(--ok)] shrink-0" />
              ) : (
                <Circle className="w-4.5 h-4.5 text-[#cbd5e1] shrink-0" />
              )}
              <span className={item.done ? 'text-[var(--ink)] font-medium' : 'text-[var(--mut)]'}>
                {item.text}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
};

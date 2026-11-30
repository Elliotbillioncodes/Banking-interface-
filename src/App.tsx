import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { PhoneApp } from './components/PhoneApp';
import { PrototypeSidebar } from './components/PrototypeSidebar';
import {
  INITIAL_ACCOUNTS,
  INITIAL_CARD,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRANSACTIONS,
  formatGHS,
  generateCardlessCode,
  generateMeterToken,
  generateReference,
} from './data/mockBanking';
import {
  BankAccount,
  CardDetails,
  NotificationItem,
  PaymentFlowType,
  PendingSubmission,
  PrototypeTasksState,
  ReceiptData,
  ScreenId,
  Transaction,
} from './types/banking';

const DEFAULT_RECEIPT: ReceiptData = {
  title: 'Payment successful',
  subtitle: 'Your data bundle is on its way.',
  amount: 20.0,
  rows: [
    { label: 'Amount', value: 'GHS 20.00' },
    { label: 'To', value: '0241234567', mono: true },
    { label: 'Bundle', value: 'MTN 3 GB' },
    { label: 'Reference', value: 'GCB-48213907', mono: true },
    { label: 'Date', value: '29 Nov 2026' },
  ],
};

const INITIAL_TASKS: PrototypeTasksState = {
  revealedBalance: false,
  usedSimpleMode: false,
  searchedPayments: false,
  completedPayment: false,
  testedRetryFlow: false,
  testedTimeoutModal: false,
};

export function App() {
  const [screen, setScreen] = useState<ScreenId>('home');
  const [activeFlow, setActiveFlow] = useState<PaymentFlowType>('data');
  const [simpleModeReturn, setSimpleModeReturn] = useState(false);

  const [accounts, setAccounts] = useState<BankAccount[]>(INITIAL_ACCOUNTS);
  const [activeAccountId, setActiveAccountId] = useState<string>(INITIAL_ACCOUNTS[0].id);
  const [balanceVisible, setBalanceVisible] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [card, setCard] = useState<CardDetails>(INITIAL_CARD);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [paymentQuery, setPaymentQuery] = useState('');
  const [pendingSubmission, setPendingSubmission] = useState<PendingSubmission | null>(null);
  const [receipt, setReceipt] = useState<ReceiptData | null>(DEFAULT_RECEIPT);

  const [highlightChanges, setHighlightChanges] = useState(true);
  const [wireframeMode, setWireframeMode] = useState(false);
  const [simulateNextFailure, setSimulateNextFailure] = useState(false);

  const [timeoutModalOpen, setTimeoutModalOpen] = useState(false);
  const [timeoutSeconds, setTimeoutSeconds] = useState(15);

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [shareSheetOpen, setShareSheetOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [tasks, setTasks] = useState<PrototypeTasksState>(INITIAL_TASKS);

  const toastTimerRef = useRef<number | null>(null);
  const processingTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  // Live S7 countdown timer
  useEffect(() => {
    if (!timeoutModalOpen) return;
    const id = window.setInterval(() => {
      setTimeoutSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setTimeoutModalOpen(false);
          setScreen('login');
          showToast('Signed out due to inactivity');
          return 15;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timeoutModalOpen, showToast]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (processingTimerRef.current) window.clearTimeout(processingTimerRef.current);
    };
  }, []);

  const executeTransaction = useCallback(
    (submission: PendingSubmission, shouldFail: boolean) => {
      setPendingSubmission(submission);
      setScreen('processing');

      if (processingTimerRef.current) window.clearTimeout(processingTimerRef.current);
      processingTimerRef.current = window.setTimeout(() => {
        if (shouldFail) {
          setSimulateNextFailure(false);
          setScreen('error');
          setTasks((t) => ({ ...t, testedRetryFlow: true }));
          return;
        }

        const ref = generateReference();
        const token =
          submission.flowType === 'ecg'
            ? generateMeterToken()
            : submission.flowType === 'cardless'
              ? generateCardlessCode()
              : undefined;

        const nowLabel = '29 Nov 2026';

        // Deduct from active account
        setAccounts((prev) =>
          prev.map((acc) =>
            acc.id === activeAccountId
              ? { ...acc, balance: Math.max(0, Number((acc.balance - submission.amount).toFixed(2))) }
              : acc
          )
        );

        // Prepend transaction
        const newTx: Transaction = {
          id: `tx-${Date.now()}`,
          title: submission.title,
          subtitle: 'Just now',
          date: nowLabel,
          amount: submission.amount,
          type: 'debit',
          status: 'Successful',
          reference: ref,
          recipient: submission.recipient,
          category: submission.category,
          token,
        };
        setTransactions((prev) => [newTx, ...prev]);

        // Add notification
        setNotifications((prev) => [
          {
            id: `n-${Date.now()}`,
            title: `${submission.title} confirmed`,
            detail: `${formatGHS(submission.amount)} · Ref ${ref}`,
            time: 'Just now',
            read: false,
          },
          ...prev,
        ]);

        setReceipt({
          title: 'Payment successful',
          subtitle:
            submission.flowType === 'data'
              ? 'Your data bundle is on its way.'
              : submission.flowType === 'cardless'
                ? 'Use this 6-digit code at any GCB ATM within 15 minutes.'
                : 'Your transaction has been processed.',
          amount: submission.amount,
          token,
          rows: [
            { label: 'Amount', value: formatGHS(submission.amount) },
            { label: 'To', value: submission.recipient },
            { label: submission.detailLabel, value: submission.detailValue },
            { label: 'Reference', value: ref, mono: true },
            { label: 'Date', value: nowLabel },
          ],
        });

        setScreen('receipt');
        setTasks((t) => ({ ...t, completedPayment: true }));
      }, 950);
    },
    [activeAccountId]
  );

  const handleRetryPayment = () => {
    setTasks((t) => ({ ...t, testedRetryFlow: true }));
    if (pendingSubmission) {
      executeTransaction(pendingSubmission, false);
    } else {
      executeTransaction(
        {
          flowType: 'data',
          title: 'MTN 3 GB Data Bundle',
          amount: 20,
          recipient: '0241234567',
          detailLabel: 'Bundle',
          detailValue: 'MTN 3 GB',
          category: 'Airtime & Data',
        },
        false
      );
    }
  };

  const handleSimulateQrPay = (merchant: string, amount: number) => {
    executeTransaction(
      {
        flowType: 'transfer',
        title: `GhQR · ${merchant}`,
        amount,
        recipient: merchant,
        detailLabel: 'Method',
        detailValue: 'GhQR Instant Pay',
        category: 'Merchant QR',
      },
      simulateNextFailure
    );
  };

  const handleJumpToScreen = (
    target: 'login' | 'home' | 'payments' | 'data' | 'error' | 'receipt' | 'simple' | 'timeout'
  ) => {
    setNotificationsOpen(false);
    setShareSheetOpen(false);
    setSelectedTransaction(null);
    setMobileToolsOpen(false);

    if (target === 'timeout') {
      if (screen === 'login') setScreen('home');
      setTimeoutSeconds(15);
      setTimeoutModalOpen(true);
      setTasks((t) => ({ ...t, testedTimeoutModal: true }));
      return;
    }

    setTimeoutModalOpen(false);

    if (target === 'data') {
      setActiveFlow('data');
      setSimpleModeReturn(false);
      setScreen('flow');
      return;
    }

    if (target === 'error') {
      setScreen('error');
      setTasks((t) => ({ ...t, testedRetryFlow: true }));
      return;
    }

    if (target === 'receipt') {
      if (!receipt) setReceipt(DEFAULT_RECEIPT);
      setScreen('receipt');
      return;
    }

    if (target === 'simple') {
      setTasks((t) => ({ ...t, usedSimpleMode: true }));
    }

    setScreen(target);
  };

  const handleResetDemo = () => {
    if (processingTimerRef.current) window.clearTimeout(processingTimerRef.current);
    setAccounts(INITIAL_ACCOUNTS);
    setActiveAccountId(INITIAL_ACCOUNTS[0].id);
    setBalanceVisible(false);
    setTransactions(INITIAL_TRANSACTIONS);
    setCard(INITIAL_CARD);
    setNotifications(INITIAL_NOTIFICATIONS);
    setPaymentQuery('');
    setPendingSubmission(null);
    setReceipt(DEFAULT_RECEIPT);
    setSimulateNextFailure(false);
    setTimeoutModalOpen(false);
    setTimeoutSeconds(15);
    setNotificationsOpen(false);
    setShareSheetOpen(false);
    setSelectedTransaction(null);
    setTasks(INITIAL_TASKS);
    setScreen('home');
    showToast('Demo state reset');
  };

  return (
    <div className="min-h-dvh flex flex-col" style={{ backgroundColor: 'var(--pg)', color: 'var(--ink)' }}>
      {/* Desktop / Tablet Top Bar */}
      <header className="hidden md:flex items-center justify-between gap-8 max-w-6xl w-full mx-auto px-6 py-4 border-b border-[var(--line)]">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleJumpToScreen('home');
          }}
          className="text-[18px] font-extrabold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0"
        >
          GCB Mobile Redesign
        </a>

        <nav className="flex items-center gap-6 text-[14px] font-medium text-[var(--mut)]">
          <button
            type="button"
            onClick={() => handleJumpToScreen('home')}
            className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'home' ? 'text-[var(--ink)] underline underline-offset-4' : ''
            }`}
          >
            Standard Home
          </button>
          <button
            type="button"
            onClick={() => handleJumpToScreen('simple')}
            className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'simple' ? 'text-[var(--ink)] underline underline-offset-4' : ''
            }`}
          >
            Simple Mode
          </button>
          <button
            type="button"
            onClick={() => handleJumpToScreen('payments')}
            className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'payments' ? 'text-[var(--ink)] underline underline-offset-4' : ''
            }`}
          >
            Payments Search
          </button>
          <button
            type="button"
            onClick={() => handleJumpToScreen('data')}
            className={`hover:text-[var(--ink)] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              screen === 'flow' ? 'text-[var(--ink)] underline underline-offset-4' : ''
            }`}
          >
            Data Bundle Flow
          </button>
        </nav>

        <button
          type="button"
          onClick={() => handleJumpToScreen('timeout')}
          className="px-4 py-2 rounded-lg text-[13px] font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer hover:opacity-95 transition"
          style={{ backgroundColor: 'var(--slate)' }}
        >
          Test Session Timeout
        </button>
      </header>

      {/* Main Responsive Workspace */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-2 py-2 md:px-6 md:py-7 flex flex-col lg:flex-row items-center lg:items-start justify-center gap-8">
        {/* Interactive Phone Viewport */}
        <div className="w-full md:w-auto flex flex-col items-center">
          {/* Mobile-only quick toolbar trigger */}
          <div className="md:hidden w-full flex items-center justify-between px-2 pb-1.5">
            <span className="text-[12.5px] font-bold text-[var(--ink)]">
              GCB Interactive Prototype
            </span>
            <button
              type="button"
              onClick={() => setMobileToolsOpen(true)}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-[var(--line)] text-[var(--ink)]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" /> Prototype Tools
            </button>
          </div>

          <PhoneApp
            screen={screen}
            activeFlow={activeFlow}
            simpleModeReturn={simpleModeReturn}
            accounts={accounts}
            activeAccountId={activeAccountId}
            balanceVisible={balanceVisible}
            transactions={transactions}
            card={card}
            notifications={notifications}
            paymentQuery={paymentQuery}
            receipt={receipt}
            highlightChanges={highlightChanges}
            wireframeMode={wireframeMode}
            timeoutModalOpen={timeoutModalOpen}
            timeoutSeconds={timeoutSeconds}
            notificationsOpen={notificationsOpen}
            shareSheetOpen={shareSheetOpen}
            selectedTransaction={selectedTransaction}
            toastMessage={toastMessage}
            onLogin={() => {
              setScreen('home');
              showToast('Signed in as Ama Mensah');
            }}
            onLogout={() => {
              setTimeoutModalOpen(false);
              setScreen('login');
              showToast('Logged out safely');
            }}
            onNavigate={(next) => {
              if (next === 'simple') setTasks((t) => ({ ...t, usedSimpleMode: true }));
              setScreen(next);
            }}
            onSelectAccount={(id) => setActiveAccountId(id)}
            onToggleBalance={() => {
              setBalanceVisible((v) => !v);
              setTasks((t) => ({ ...t, revealedBalance: true }));
            }}
            onSimpleBalanceChecked={() => setTasks((t) => ({ ...t, usedSimpleMode: true }))}
            onEnableSimpleMode={() => {
              setTasks((t) => ({ ...t, usedSimpleMode: true }));
              setScreen('simple');
            }}
            onExitSimpleMode={() => setScreen('home')}
            onPaymentQueryChange={(q) => {
              setPaymentQuery(q);
              if (q.trim().length > 0) {
                setTasks((t) => ({ ...t, searchedPayments: true }));
              }
            }}
            onStartFlow={(flow, fromSimple = false) => {
              setActiveFlow(flow);
              setSimpleModeReturn(fromSimple);
              setScreen('flow');
            }}
            onSubmitFlow={(submission) => executeTransaction(submission, simulateNextFailure)}
            onRetryPayment={handleRetryPayment}
            onDoneReceipt={() => setScreen(simpleModeReturn ? 'simple' : 'home')}
            onUpdateCard={setCard}
            onSimulateQrPay={handleSimulateQrPay}
            onStayLoggedIn={() => {
              setTimeoutModalOpen(false);
              setTimeoutSeconds(15);
              showToast('Session extended');
            }}
            onTriggerTimeout={() => {
              setTimeoutSeconds(15);
              setTimeoutModalOpen(true);
              setTasks((t) => ({ ...t, testedTimeoutModal: true }));
            }}
            onOpenNotifications={() => setNotificationsOpen(true)}
            onCloseNotifications={() => setNotificationsOpen(false)}
            onMarkAllRead={() => {
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
              showToast('All notifications marked as read');
            }}
            onOpenShareDetails={() => setShareSheetOpen(true)}
            onCloseShareDetails={() => setShareSheetOpen(false)}
            onSelectTransaction={setSelectedTransaction}
            onToast={showToast}
          />
        </div>

        {/* Desktop & Tablet Side Workbench */}
        <div className="hidden md:block w-full lg:w-auto">
          <PrototypeSidebar
            currentScreen={screen}
            timeoutOpen={timeoutModalOpen}
            highlightChanges={highlightChanges}
            wireframeMode={wireframeMode}
            simulateNextFailure={simulateNextFailure}
            tasks={tasks}
            onJumpToScreen={handleJumpToScreen}
            onToggleHighlight={() => setHighlightChanges((v) => !v)}
            onToggleWireframe={() => setWireframeMode((v) => !v)}
            onToggleSimulateFailure={() => setSimulateNextFailure((v) => !v)}
            onResetDemo={handleResetDemo}
          />
        </div>
      </main>

      {/* Mobile Prototype Tools Drawer */}
      {mobileToolsOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex justify-end bg-black/50"
          onClick={() => setMobileToolsOpen(false)}
        >
          <div
            className="w-[88%] max-w-[380px] h-full bg-[var(--pg)] overflow-y-auto p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <b className="text-[16px] text-[var(--ink)]">Prototype Tools</b>
              <button
                type="button"
                onClick={() => setMobileToolsOpen(false)}
                aria-label="Close prototype tools"
                className="p-2 rounded-lg bg-white border border-[var(--line)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <PrototypeSidebar
              currentScreen={screen}
              timeoutOpen={timeoutModalOpen}
              highlightChanges={highlightChanges}
              wireframeMode={wireframeMode}
              simulateNextFailure={simulateNextFailure}
              tasks={tasks}
              onJumpToScreen={handleJumpToScreen}
              onToggleHighlight={() => setHighlightChanges((v) => !v)}
              onToggleWireframe={() => setWireframeMode((v) => !v)}
              onToggleSimulateFailure={() => setSimulateNextFailure((v) => !v)}
              onResetDemo={handleResetDemo}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

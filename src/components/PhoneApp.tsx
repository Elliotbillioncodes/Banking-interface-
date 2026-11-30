import React from 'react';
import {
  ArrowLeftRight,
  Bell,
  Clock,
  Copy,
  CreditCard,
  HelpCircle,
  Home,
  LayoutGrid,
  QrCode,
  X,
} from 'lucide-react';
import { formatGHS } from '../data/mockBanking';
import {
  BankAccount,
  CardDetails,
  NotificationItem,
  PaymentFlowType,
  ReceiptData,
  ScreenId,
  Transaction,
} from '../types/banking';
import { HomeScreen } from './screens/HomeScreen';
import { ErrorScreen, PaymentFlowScreen, ProcessingScreen, ReceiptScreen } from './screens/PaymentFlowScreen';
import { PaymentsScreen } from './screens/PaymentsScreen';
import {
  AccountsScreen,
  CardsScreen,
  HelpScreen,
  LoginScreen,
  MoreScreen,
  QrScreen,
  TransactionsScreen,
} from './screens/SecondaryScreens';
import { SimpleModeScreen } from './screens/SimpleModeScreen';
import { TransactionAnalysisScreen } from './screens/TransactionAnalysisScreen';

interface PhoneAppProps {
  screen: ScreenId;
  activeFlow: PaymentFlowType;
  simpleModeReturn: boolean;
  accounts: BankAccount[];
  activeAccountId: string;
  balanceVisible: boolean;
  transactions: Transaction[];
  card: CardDetails;
  notifications: NotificationItem[];
  paymentQuery: string;
  receipt: ReceiptData | null;
  highlightChanges: boolean;
  wireframeMode: boolean;
  timeoutModalOpen: boolean;
  timeoutSeconds: number;
  notificationsOpen: boolean;
  shareSheetOpen: boolean;
  selectedTransaction: Transaction | null;
  toastMessage: string | null;
  onLogin: () => void;
  onLogout: () => void;
  onNavigate: (screen: ScreenId) => void;
  onSelectAccount: (id: string) => void;
  onToggleBalance: () => void;
  onSimpleBalanceChecked: () => void;
  onEnableSimpleMode: () => void;
  onExitSimpleMode: () => void;
  onPaymentQueryChange: (q: string) => void;
  onStartFlow: (flow: PaymentFlowType, fromSimple?: boolean) => void;
  onSubmitFlow: (submission: Parameters<React.ComponentProps<typeof PaymentFlowScreen>['onSubmit']>[0]) => void;
  onRetryPayment: () => void;
  onDoneReceipt: () => void;
  onUpdateCard: (next: CardDetails) => void;
  onSimulateQrPay: (merchant: string, amount: number) => void;
  onStayLoggedIn: () => void;
  onTriggerTimeout: () => void;
  onCloseNotifications: () => void;
  onOpenNotifications: () => void;
  onMarkAllRead: () => void;
  onOpenShareDetails: () => void;
  onCloseShareDetails: () => void;
  onSelectTransaction: (tx: Transaction | null) => void;
  onToast: (msg: string) => void;
}

const SHOW_NAV_SCREENS = new Set<ScreenId>([
  'home',
  'payments',
  'cards',
  'qr',
  'help',
  'more',
  'analysis',
]);

export const PhoneApp: React.FC<PhoneAppProps> = ({
  screen,
  activeFlow,
  simpleModeReturn,
  accounts,
  activeAccountId,
  balanceVisible,
  transactions,
  card,
  notifications,
  paymentQuery,
  receipt,
  highlightChanges,
  wireframeMode,
  timeoutModalOpen,
  timeoutSeconds,
  notificationsOpen,
  shareSheetOpen,
  selectedTransaction,
  toastMessage,
  onLogin,
  onLogout,
  onNavigate,
  onSelectAccount,
  onToggleBalance,
  onSimpleBalanceChecked,
  onEnableSimpleMode,
  onExitSimpleMode,
  onPaymentQueryChange,
  onStartFlow,
  onSubmitFlow,
  onRetryPayment,
  onDoneReceipt,
  onUpdateCard,
  onSimulateQrPay,
  onStayLoggedIn,
  onTriggerTimeout,
  onCloseNotifications,
  onOpenNotifications,
  onMarkAllRead,
  onOpenShareDetails,
  onCloseShareDetails,
  onSelectTransaction,
  onToast,
}) => {
  const activeAccount = accounts.find((a) => a.id === activeAccountId) ?? accounts[0];
  const unreadCount = notifications.filter((n) => !n.read).length;
  const showNav = SHOW_NAV_SCREENS.has(screen);

  return (
    <div
      className={`relative w-full md:w-[348px] h-[calc(100dvh-16px)] md:h-[690px] md:rounded-[38px] md:border-[8px] border-[#20272b] overflow-hidden flex flex-col shadow-2xl select-none ${
        highlightChanges ? 'highlight-changes' : ''
      } ${wireframeMode ? 'phone-wireframe' : ''}`}
      style={{ backgroundColor: 'var(--phone-bg)', color: 'var(--phone-tx)' }}
    >
      {/* Active Screen Content */}
      <div className="flex flex-col flex-1 min-h-0">
        {screen === 'login' && <LoginScreen onLogin={onLogin} />}

        {screen === 'home' && (
          <HomeScreen
            account={activeAccount}
            balanceVisible={balanceVisible}
            onToggleBalance={onToggleBalance}
            transactions={transactions}
            unreadCount={unreadCount}
            onOpenNotifications={onOpenNotifications}
            onOpenShareDetails={onOpenShareDetails}
            onLogout={onLogout}
            onNavigate={onNavigate}
            onStartFlow={(flow) => onStartFlow(flow, false)}
            onSelectTransaction={(tx) => onSelectTransaction(tx)}
            onEnableSimpleMode={onEnableSimpleMode}
          />
        )}

        {screen === 'simple' && (
          <SimpleModeScreen
            account={activeAccount}
            onExitSimpleMode={onExitSimpleMode}
            onStartSimpleFlow={(flow) => onStartFlow(flow, true)}
            onBalanceChecked={onSimpleBalanceChecked}
          />
        )}

        {screen === 'payments' && (
          <PaymentsScreen
            query={paymentQuery}
            onQueryChange={onPaymentQueryChange}
            onSelectPayment={(flow) => onStartFlow(flow, false)}
          />
        )}

        {screen === 'flow' && (
          <PaymentFlowScreen
            key={activeFlow}
            flowType={activeFlow}
            accounts={accounts}
            activeAccountId={activeAccountId}
            simpleModeReturn={simpleModeReturn}
            onBack={() => onNavigate(simpleModeReturn ? 'simple' : 'payments')}
            onSubmit={onSubmitFlow}
          />
        )}

        {screen === 'processing' && <ProcessingScreen />}

        {screen === 'error' && (
          <ErrorScreen
            onRetry={onRetryPayment}
            onCheckTransactions={() => onNavigate('transactions')}
          />
        )}

        {screen === 'receipt' && receipt && (
          <ReceiptScreen
            receipt={receipt}
            onDone={onDoneReceipt}
            onShareReceipt={() => onToast('Receipt shared (demo)')}
            onCopyToken={(token) => {
              navigator.clipboard?.writeText(token).catch(() => {});
              onToast('Code copied to clipboard');
            }}
          />
        )}

        {screen === 'accounts' && (
          <AccountsScreen
            accounts={accounts}
            activeAccountId={activeAccountId}
            onSelectAccount={(id) => {
              onSelectAccount(id);
              onNavigate('home');
              onToast('Primary account switched');
            }}
            onBack={() => onNavigate('home')}
            onTransfer={() => onStartFlow('transfer', false)}
          />
        )}

        {screen === 'transactions' && (
          <TransactionsScreen
            transactions={transactions}
            onBack={() => onNavigate('home')}
            onSelectTransaction={(tx) => onSelectTransaction(tx)}
          />
        )}

        {screen === 'cards' && (
          <CardsScreen card={card} onUpdateCard={onUpdateCard} onToast={onToast} />
        )}

        {screen === 'qr' && (
          <QrScreen
            account={activeAccount}
            onSimulateScanPay={onSimulateQrPay}
            onToast={onToast}
          />
        )}

        {screen === 'help' && <HelpScreen onToast={onToast} />}

        {screen === 'more' && (
          <MoreScreen
            account={activeAccount}
            transactions={transactions}
            onEnableSimpleMode={onEnableSimpleMode}
            onTriggerTimeout={onTriggerTimeout}
            onStartFlow={(flow) => onStartFlow(flow, false)}
            onOpenAnalysis={() => onNavigate('analysis')}
            onOpenAccounts={() => onNavigate('accounts')}
            onOpenTransactions={() => onNavigate('transactions')}
            onLogout={onLogout}
            onToast={onToast}
          />
        )}

        {screen === 'analysis' && (
          <TransactionAnalysisScreen
            transactions={transactions}
            onBack={() => onNavigate('more')}
            onSelectTransaction={(tx) => onSelectTransaction(tx)}
          />
        )}
      </div>

      {/* Bottom Tab Navigation + Raised Center QR */}
      {showNav && (
        <nav
          aria-label="Mobile banking navigation"
          className="wf-nav relative shrink-0 grid grid-cols-5 bg-white pt-1.5 pb-2 px-0.5"
          style={{ borderTop: '1px solid var(--phone-line)' }}
        >
          <button
            type="button"
            onClick={() => onNavigate('qr')}
            aria-label="QR scanner"
            className="wf-qr absolute left-1/2 -top-[26px] -translate-x-1/2 w-[52px] h-[52px] rounded-full flex items-center justify-center cursor-pointer active:scale-95 transition z-10 shadow-md"
            style={{
              backgroundColor: 'var(--hd)',
              color: '#ffffff',
              border: '3px solid var(--phone-bg)',
            }}
          >
            <QrCode className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 text-[11px] cursor-pointer transition ${
              screen === 'home' ? 'font-bold text-[var(--hd)]' : 'text-[#8a949a] hover:text-[#333]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('payments')}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 text-[11px] cursor-pointer transition ${
              screen === 'payments' ? 'font-bold text-[var(--hd)]' : 'text-[#8a949a] hover:text-[#333]'
            }`}
          >
            <ArrowLeftRight className="w-5 h-5" />
            <span>Payments</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('cards')}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 text-[11px] cursor-pointer transition pt-5 ${
              screen === 'cards' ? 'font-bold text-[var(--hd)]' : 'text-[#8a949a] hover:text-[#333]'
            }`}
          >
            <CreditCard className="w-4.5 h-4.5" />
            <span>Cards</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('help')}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 text-[11px] cursor-pointer transition ${
              screen === 'help' ? 'font-bold text-[var(--hd)]' : 'text-[#8a949a] hover:text-[#333]'
            }`}
          >
            <HelpCircle className="w-5 h-5" />
            <span>Help</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('more')}
            className={`flex flex-col items-center justify-center gap-0.5 py-0.5 text-[11px] cursor-pointer transition ${
              screen === 'more' || screen === 'analysis'
                ? 'font-bold text-[var(--hd)]'
                : 'text-[#8a949a] hover:text-[#333]'
            }`}
          >
            <LayoutGrid className="w-5 h-5" />
            <span>More</span>
          </button>
        </nav>
      )}

      {/* Notifications Sheet */}
      {notificationsOpen && (
        <div
          className="absolute inset-0 z-30 flex items-end justify-center p-2.5"
          style={{ backgroundColor: 'rgba(15,20,24,0.58)' }}
          onClick={onCloseNotifications}
        >
          <div
            className="wf-card w-full bg-white rounded-2xl p-4 max-h-[75%] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--phone-line)]">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[var(--hd)]" />
                <b className="text-[15px] text-[var(--phone-tx)]">Notifications</b>
              </div>
              <div className="flex items-center gap-3">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="text-[12px] font-bold text-[var(--hd)] underline cursor-pointer"
                  >
                    Mark read
                  </button>
                )}
                <button
                  type="button"
                  onClick={onCloseNotifications}
                  aria-label="Close notifications"
                  className="p-1 rounded-full hover:bg-black/5 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="overflow-y-auto phone-scroll divide-y divide-[var(--phone-line)] mt-1">
              {notifications.map((n) => (
                <div key={n.id} className="py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <b className="text-[13.5px] text-[var(--phone-tx)]">{n.title}</b>
                    {!n.read && (
                      <span
                        className="text-[10px] font-bold uppercase"
                        style={{ color: 'var(--accd)' }}
                      >
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-[var(--phone-mut)] mt-0.5">{n.detail}</p>
                  <small className="text-[11px] text-[#7a858b]">{n.time}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Share Account Details Sheet */}
      {shareSheetOpen && (
        <div
          className="absolute inset-0 z-30 flex items-end justify-center p-2.5"
          style={{ backgroundColor: 'rgba(15,20,24,0.58)' }}
          onClick={onCloseShareDetails}
        >
          <div
            className="wf-card w-full bg-white rounded-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2.5 border-b border-[var(--phone-line)]">
              <b className="text-[15px] text-[var(--phone-tx)]">Share Account Details</b>
              <button
                type="button"
                onClick={onCloseShareDetails}
                aria-label="Close share sheet"
                className="p-1 rounded-full hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-3 space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[var(--phone-mut)]">Account Name</span>
                <b className="text-[var(--phone-tx)]">Truth Myson</b>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--phone-mut)]">Account Number</span>
                <b className="font-mono-num text-[var(--phone-tx)]">{activeAccount.fullNumber}</b>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--phone-mut)]">Bank & Branch</span>
                <b className="text-[var(--phone-tx)]">GCB · {activeAccount.branch}</b>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(activeAccount.fullNumber).catch(() => {});
                onCloseShareDetails();
                onToast('Account number copied to clipboard');
              }}
              className="wf-btn-primary w-full mt-4 py-2.5 rounded-xl font-bold text-[14px] text-white flex items-center justify-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: 'var(--hd)' }}
            >
              <Copy className="w-4 h-4" /> Copy account number
            </button>
          </div>
        </div>
      )}

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <div
          className="absolute inset-0 z-30 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(15,20,24,0.58)' }}
          onClick={() => onSelectTransaction(null)}
        >
          <div
            className="wf-card w-full bg-white rounded-2xl p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-2 border-b border-[var(--phone-line)]">
              <b className="text-[15px] text-[var(--phone-tx)]">Transaction Receipt</b>
              <button
                type="button"
                onClick={() => onSelectTransaction(null)}
                aria-label="Close transaction receipt"
                className="p-1 rounded-full hover:bg-black/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-3 text-center">
              <div className="text-[20px] font-extrabold tabular-nums text-[var(--phone-tx)]">
                {selectedTransaction.type === 'credit' ? '+ ' : ''}
                {formatGHS(selectedTransaction.amount)}
              </div>
              <div className="text-[12px] font-bold text-[var(--phone-ok)] mt-0.5">
                {selectedTransaction.status}
              </div>
            </div>
            <div className="mt-3 divide-y divide-[var(--phone-line)] text-[13px]">
              <div className="py-2 flex justify-between gap-2">
                <span className="text-[var(--phone-mut)]">Item</span>
                <b className="text-right text-[var(--phone-tx)]">{selectedTransaction.title}</b>
              </div>
              {selectedTransaction.recipient && (
                <div className="py-2 flex justify-between gap-2">
                  <span className="text-[var(--phone-mut)]">Party</span>
                  <b className="text-right text-[var(--phone-tx)]">{selectedTransaction.recipient}</b>
                </div>
              )}
              <div className="py-2 flex justify-between gap-2">
                <span className="text-[var(--phone-mut)]">Reference</span>
                <b className="font-mono-num text-[var(--phone-tx)]">
                  {selectedTransaction.reference}
                </b>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <span className="text-[var(--phone-mut)]">Date</span>
                <b className="text-[var(--phone-tx)]">{selectedTransaction.date}</b>
              </div>
              {selectedTransaction.token && (
                <div className="py-2 flex justify-between gap-2">
                  <span className="text-[var(--phone-mut)]">Token</span>
                  <b className="font-mono-num text-[var(--phone-tx)]">
                    {selectedTransaction.token}
                  </b>
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={() => onSelectTransaction(null)}
              className="wf-btn-primary w-full mt-3 py-2.5 rounded-xl font-bold text-[14px] text-white cursor-pointer"
              style={{ backgroundColor: 'var(--hd)' }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* S7 · Session Timeout Warning Modal */}
      {timeoutModalOpen && (
        <div
          className="absolute inset-0 z-40 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(15,20,24,0.64)' }}
        >
          <div className="wf-card w-full bg-white rounded-2xl p-5 text-center shadow-xl">
            <div
              className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white"
              style={{ backgroundColor: 'var(--phone-warn)' }}
            >
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="mt-3 text-[18.5px] font-bold text-[var(--phone-tx)] flex items-center justify-center">
              Still there? <em className="newtag not-italic">NEW</em>
            </h3>
            <p className="mt-1.5 mb-4 text-[13.5px] text-[var(--phone-mut)]">
              For your safety, you will be logged out in{' '}
              <b className="font-mono-num text-[var(--phone-tx)]">{timeoutSeconds}</b> seconds.
            </p>
            <button
              type="button"
              onClick={onStayLoggedIn}
              className="wf-btn-primary w-full py-3 rounded-xl font-bold text-[14.5px] text-white cursor-pointer active:scale-[0.99]"
              style={{ backgroundColor: 'var(--hd)' }}
            >
              Stay logged in
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="wf-btn-secondary w-full mt-2 py-2.5 rounded-xl font-bold text-[14.5px] border-2 cursor-pointer active:scale-[0.99]"
              style={{ borderColor: 'var(--hd)', color: 'var(--hd)' }}
            >
              Log out now
            </button>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="absolute left-3.5 right-3.5 bottom-[76px] z-50 bg-[#111827] text-white px-3 py-2 rounded-xl text-[12.5px] font-medium text-center shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};

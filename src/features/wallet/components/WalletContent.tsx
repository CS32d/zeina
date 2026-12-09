import { WalletHeader } from "./WalletHeader";
import { WalletBalances } from "./WalletBalances";
import { WalletHistory } from "./WalletHistory";
import { WalletTopup } from "./WalletTopup";
import { useWalletPage } from "../hooks/useWalletPage";

export function WalletContent({ userId, revision }: { userId: number; revision: number }) {
  const { busy, refresh, balance, showHeld, setShowHeld, transactions, typeFilter, setTypeFilter, shown, meta, setPage, amount, setAmount, notice, setNotice, uncertain, setUncertain, topup, canSubmit, handleTopup, demoEnabled, confirming, confirmTopup, cancelConfirm, value } = useWalletPage(userId, revision);
  return (
    <section dir="rtl" className="wallet-page">
      <div className="wallet-container">
        <WalletHeader busy={busy} refresh={refresh} />

        <WalletBalances balance={balance} showHeld={showHeld} setShowHeld={setShowHeld} />

        <div className="wallet-body">
          <WalletHistory typeFilter={typeFilter} setTypeFilter={setTypeFilter} transactions={transactions} shown={shown} meta={meta} busy={busy} setPage={setPage} />

          <WalletTopup amount={amount} setAmount={setAmount} notice={notice} setNotice={setNotice} uncertain={uncertain} setUncertain={setUncertain} topup={topup} canSubmit={canSubmit} handleTopup={handleTopup} demoEnabled={demoEnabled} confirming={confirming} confirmTopup={confirmTopup} cancelConfirm={cancelConfirm} value={value} busy={busy} balance={balance} transactions={transactions} />
        </div>
      </div>
    </section>
  );
}

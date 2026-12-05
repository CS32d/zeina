import { Link } from "react-router";

import { RefreshCw } from "lucide-react";

import type { useWalletPage } from "../hooks/useWalletPage";

export function WalletHeader({ busy, refresh }: Pick<ReturnType<typeof useWalletPage>, "busy" | "refresh">) {
  return (
    <header className="wallet-header">
      <h1>محفظتي</h1>

      <div className="wallet-header-actions">
        <Link to="/profile" className="wallet-back">
          رجوع
        </Link>

        <button
          type="button"
          aria-label="تحديث"
          disabled={busy}
          onClick={() => void refresh()}
          className="wallet-refresh"
        >
          <RefreshCw size={20} />
        </button>
      </div>
    </header>
  );
}

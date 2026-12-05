import { ShieldCheck, CircleX, ScanLine } from "lucide-react";
import hourglass from "@/assets/auth/hourglass.webp";

import type { VerificationContext } from "./VerificationGate";

export function IdentityStatusIcon({ status }: { status: VerificationContext["verification"]["status"] }) {
  return (
    <>
      {status === "PENDING" && (
        <img
          src={hourglass}
          alt=""
          width={76}
          height={165}
          className="h-[10.3125rem] w-auto"
        />
      )}

      {status === "APPROVED" && (
        <ShieldCheck size={90} className="text-success" />
      )}

      {status === "REJECTED" && (
        <CircleX size={90} className="text-error" />
      )}

      {status === "NONE" && (
        <ScanLine size={90} className="text-primary" />
      )}
    </>
  );
}

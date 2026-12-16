"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AdminRefundForm({
  capturedPayments,
}: {
  capturedPayments: {
    id: string;
    receipt_number: string;
    amount_paise: number;
    reference_id: string;
  }[];
}) {
  const router = useRouter();
  const [paymentId, setPaymentId] = useState(capturedPayments[0]?.id ?? "");
  const [amountRupees, setAmountRupees] = useState(
    capturedPayments[0] ? String(capturedPayments[0].amount_paise / 100) : ""
  );
  const [reason, setReason] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [okMsg, setOkMsg] = useState<string | null>(null);

  if (capturedPayments.length === 0) return null;

  async function handleRefund(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setOkMsg(null);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/refunds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          paymentId,
          amountPaise: Math.round(Number(amountRupees) * 100),
          reason,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Refund could not be processed.");
        return;
      }
      setOkMsg(`Refund processed (${data.razorpayRefundId}).`);
      setReason("");
      router.refresh();
    } catch {
      setError("Failed to initiate refund.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleRefund} className="space-y-3 border-t border-[#DDD7CA] pt-4 mt-4">
      <p className="text-sm font-semibold text-[#173D32]">
        Initiate Razorpay Refund
      </p>
      {error && (
        <div className="rounded-lg border border-[#E4BABA] bg-[#F9EAEA] p-3 text-xs text-[#173D32] flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {okMsg && (
        <div className="rounded-lg border border-[#C9C1B2] bg-[#F5F1E8] p-3 text-xs text-[#173D32] flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{okMsg}</span>
        </div>
      )}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <select
          value={paymentId}
          onChange={(e) => {
            const p = capturedPayments.find((x) => x.id === e.target.value);
            setPaymentId(e.target.value);
            if (p) setAmountRupees(String(p.amount_paise / 100));
          }}
          className="flex h-10 rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] px-3 text-xs text-[#173D32]"
        >
          {capturedPayments.map((p) => (
            <option key={p.id} value={p.id}>
              {p.receipt_number} ({p.reference_id})
            </option>
          ))}
        </select>
        <Input
          type="number"
          min={1}
          required
          value={amountRupees}
          onChange={(e) => setAmountRupees(e.target.value)}
          placeholder="Amount (₹)"
          className="h-10 tabular-nums"
        />
        <Input
          required
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Refund reason"
          className="h-10"
        />
      </div>
      <Button type="submit" variant="outline" size="sm" disabled={busy}>
        {busy ? "Processing Refund..." : "Process Refund"}
      </Button>
    </form>
  );
}

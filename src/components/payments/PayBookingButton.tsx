"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { publicEnv } from "@/lib/env";
import { formatINR } from "@/lib/utils";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function PayBookingButton({
  bookingId,
  amountPaise,
  bookingStatus,
  paymentStatus,
  customerName,
  customerEmail,
  customerPhone,
}: {
  bookingId: string;
  amountPaise: number;
  bookingStatus: string;
  paymentStatus: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string | null;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canPay =
    paymentStatus !== "paid" &&
    ["confirmed", "assigned", "in_progress", "completed"].includes(bookingStatus);

  if (!canPay) return null;

  async function handlePay() {
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to initiate Razorpay checkout.");
        setBusy(false);
        return;
      }

      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setError("Unable to load Razorpay Checkout script.");
        setBusy(false);
        return;
      }

      const rzp = new window.Razorpay({
        key: data.keyId,
        amount: data.amountPaise,
        currency: data.currency,
        name: "AGAPI Elder Care",
        description: `Booking ${data.referenceId}`,
        order_id: data.orderId,
        prefill: {
          name: customerName,
          email: customerEmail,
          contact: customerPhone || undefined,
        },
        theme: { color: "#0d0c22" },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verifyRes = await fetch("/api/payments/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(response),
          });
          if (verifyRes.ok) {
            router.refresh();
          } else {
            setError("Payment verification failed. Contact support with your order ID.");
          }
          setBusy(false);
        },
        modal: {
          ondismiss: () => setBusy(false),
        },
      });

      rzp.open();
    } catch {
      setError("Failed to start payment checkout.");
      setBusy(false);
    }
  }

  return (
    <div className="rounded-[12px] border border-[#e7e7e9] bg-[#faf9fb] p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <p className="text-[14px] font-bold text-[#0d0c22]">
              Complete Payment ({formatINR(amountPaise)})
            </p>
            {publicEnv.isPaymentTestMode && (
              <Badge variant="warning">Test Mode</Badge>
            )}
          </div>
          <p className="text-[12px] text-[#524b63]">
            Supports UPI, Debit/Credit Cards, and Net Banking via Razorpay.
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          size="md"
          disabled={busy}
          onClick={handlePay}
        >
          <CreditCard className="h-4 w-4" />
          <span>{busy ? "Opening Checkout..." : "Pay via Razorpay"}</span>
        </Button>
      </div>

      {error && (
        <div className="rounded-[8px] border border-[#f9ccdd] bg-[#fdedf3] p-3 text-[12px] text-[#0d0c22] flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-[#ea4c89] shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

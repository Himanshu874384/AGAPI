"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatINR } from "@/lib/utils";

interface PricingRow {
  id: string;
  tier_name: string;
  duration_minutes: number;
  price_paise: number;
  is_active: boolean;
  serviceName: string;
}

export function AdminPricingTable({ rows }: { rows: PricingRow[] }) {
  const router = useRouter();
  const [prices, setPrices] = useState<Record<string, string>>(
    Object.fromEntries(rows.map((r) => [r.id, String(r.price_paise / 100)]))
  );
  const [savingId, setSavingId] = useState<string | null>(null);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function saveRow(row: PricingRow, isActive: boolean) {
    setError(null);
    setSavedId(null);
    setSavingId(row.id);
    const rupees = Math.max(0, Math.round(Number(prices[row.id] || 0)));
    try {
      const res = await fetch("/api/admin/pricing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pricingId: row.id,
          pricePaise: rupees * 100,
          isActive,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Unable to update pricing.");
        return;
      }
      setSavedId(row.id);
      router.refresh();
    } catch {
      setError("Network error updating price.");
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="space-y-3">
      {error && (
        <div className="rounded-[8px] border border-[#f9ccdd] bg-[#fdedf3] p-3 text-[13px] text-[#0d0c22] flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-[#ea4c89] shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="divide-y divide-[#e7e7e9]">
        {rows.map((row) => (
          <div
            key={row.id}
            className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
          >
            <div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-[#0d0c22] text-sm">
                  {row.serviceName} — {row.tier_name}
                </p>
                <Badge variant={row.is_active ? "pro-plus" : "pro"}>
                  {row.is_active ? "ACTIVE" : "DISABLED"}
                </Badge>
              </div>
              <p className="text-xs text-[#6e6d7a] tabular-nums mt-0.5">
                {row.duration_minutes} mins · Live DB Price:{" "}
                <strong className="text-[#0d0c22]">
                  {formatINR(row.price_paise)}
                </strong>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Input
                type="number"
                min={0}
                value={prices[row.id]}
                onChange={(e) =>
                  setPrices((prev) => ({ ...prev, [row.id]: e.target.value }))
                }
                className="w-28 h-9 tabular-nums"
                aria-label={`Price in INR for ${row.tier_name}`}
              />
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={savingId === row.id}
                onClick={() => saveRow(row, row.is_active)}
              >
                {savingId === row.id ? "Saving..." : "Save ₹"}
              </Button>
              <Button
                type="button"
                variant={row.is_active ? "outline" : "secondary"}
                size="sm"
                disabled={savingId === row.id}
                onClick={() => saveRow(row, !row.is_active)}
              >
                {row.is_active ? "Disable" : "Enable"}
              </Button>
              {savedId === row.id && (
                <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#0d0c22]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#ea4c89]" />
                  Saved
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

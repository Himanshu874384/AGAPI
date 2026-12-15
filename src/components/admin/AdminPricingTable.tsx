"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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

  async function saveRow(row: PricingRow, isActive: boolean) {
    setSavingId(row.id);
    const rupees = Math.max(0, Math.round(Number(prices[row.id] || 0)));
    try {
      await fetch("/api/admin/pricing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pricingId: row.id,
          pricePaise: rupees * 100,
          isActive,
        }),
      });
      router.refresh();
    } finally {
      setSavingId(null);
    }
  }

  return (
    <div className="divide-y divide-[#e7e7e9]">
      {rows.map((row) => (
        <div
          key={row.id}
          className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div>
            <p className="font-semibold text-[#0d0c22] text-sm">
              {row.serviceName} — {row.tier_name}
            </p>
            <p className="text-xs text-[#6e6d7a] tabular-nums">
              {row.duration_minutes} mins · Current:{" "}
              {formatINR(row.price_paise)}
            </p>
          </div>
          <div className="flex items-center gap-2">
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
              Save ₹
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
          </div>
        </div>
      ))}
    </div>
  );
}

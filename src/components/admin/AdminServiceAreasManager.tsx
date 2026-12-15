"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";

interface AreaRow {
  id: string;
  city: string;
  state: string;
  locality_name: string;
  pin_code: string;
  is_active: boolean;
}

export function AdminServiceAreasManager({
  initialAreas,
}: {
  initialAreas: AreaRow[];
}) {
  const router = useRouter();
  const [city, setCity] = useState("Kanpur");
  const [state, setState] = useState("Uttar Pradesh");
  const [locality, setLocality] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const res = await fetch("/api/admin/service-areas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city,
          state,
          localityName: locality,
          pinCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to add service area.");
        return;
      }
      setLocality("");
      setPinCode("");
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  async function toggleArea(area: AreaRow) {
    setBusy(true);
    try {
      await fetch("/api/admin/service-areas", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ areaId: area.id, isActive: !area.is_active }),
      });
      router.refresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Add Service Locality / City Expansion</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAdd} className="space-y-4">
            {error && (
              <div className="rounded-lg border border-[#f9ccdd] bg-[#fdedf3] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
              <div>
                <FieldLabel htmlFor="sa-city">City</FieldLabel>
                <Input
                  id="sa-city"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>
              <div>
                <FieldLabel htmlFor="sa-state">State</FieldLabel>
                <Input
                  id="sa-state"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                />
              </div>
              <div>
                <FieldLabel htmlFor="sa-loc">Locality</FieldLabel>
                <Input
                  id="sa-loc"
                  required
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="e.g., Arya Nagar"
                />
              </div>
              <div>
                <FieldLabel htmlFor="sa-pin">PIN Code</FieldLabel>
                <Input
                  id="sa-pin"
                  required
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) =>
                    setPinCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  placeholder="208002"
                  className="tabular-nums"
                />
              </div>
            </div>
            <Button type="submit" variant="primary" size="sm" disabled={busy}>
              Add Service Zone
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Configured PIN Codes</CardTitle>
        </CardHeader>
        <CardContent className="divide-y divide-[#e7e7e9]">
          {initialAreas.map((area) => (
            <div
              key={area.id}
              className="py-3 flex items-center justify-between gap-3 text-sm"
            >
              <div>
                <span className="font-semibold text-[#0d0c22] tabular-nums">
                  {area.pin_code}
                </span>{" "}
                — {area.locality_name}, {area.city} ({area.state})
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={area.is_active ? "success" : "warning"}>
                  {area.is_active ? "Active" : "Paused"}
                </Badge>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={busy}
                  onClick={() => toggleArea(area)}
                >
                  {area.is_active ? "Pause" : "Activate"}
                </Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

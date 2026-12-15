"use client";

import { useState } from "react";
import { AlertCircle, MapPin, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldLabel, Input } from "@/components/ui/input";

interface AddressItem {
  id: string;
  label: string;
  address_line_1: string;
  address_line_2: string | null;
  landmark: string | null;
  city: string;
  state: string;
  pin_code: string;
}

export function AddressesManager({
  initialAddresses,
  activePins,
}: {
  initialAddresses: AddressItem[];
  activePins: { pin_code: string; locality_name: string }[];
}) {
  const [addresses, setAddresses] = useState<AddressItem[]>(initialAddresses);
  const [showForm, setShowForm] = useState(initialAddresses.length === 0);
  const [label, setLabel] = useState("Parents Home");
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const matchedAreas = activePins.filter((a) => a.pin_code === pinCode.trim());

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/customer/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          label,
          addressLine1: line1,
          addressLine2: line2 || undefined,
          landmark: landmark || undefined,
          city: "Kanpur",
          state: "Uttar Pradesh",
          pinCode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save address.");
        return;
      }
      setAddresses((prev) => [data.address, ...prev]);
      setShowForm(false);
      setLine1("");
      setLine2("");
      setLandmark("");
      setPinCode("");
    } catch {
      setError("Failed to save address.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="tracking-tight text-3xl font-semibold text-[#0d0c22]">
            Saved Kanpur Addresses
          </h1>
          <p className="text-sm text-[#524b63]">
            Store verified Kanpur residential addresses for quick service booking.
          </p>
        </div>
        <Button
          variant="primary"
          size="md"
          onClick={() => setShowForm((p) => !p)}
        >
          <Plus className="h-4 w-4" />
          <span>{showForm ? "Close Form" : "Add Kanpur Address"}</span>
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Add New Kanpur Address</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg border border-[#f9ccdd] bg-[#fdedf3] p-3 text-sm text-[#0d0c22] flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="addr-label">Address Label *</FieldLabel>
                  <Input
                    id="addr-label"
                    required
                    value={label}
                    onChange={(e) => setLabel(e.target.value)}
                    placeholder="Parents Home"
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="addr-pin">Kanpur PIN Code *</FieldLabel>
                  <Input
                    id="addr-pin"
                    required
                    maxLength={6}
                    value={pinCode}
                    onChange={(e) =>
                      setPinCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    placeholder="e.g., 208002"
                    className="tabular-nums"
                  />
                  {pinCode.length === 6 && (
                    <p
                      className={`text-xs mt-1 ${
                        matchedAreas.length > 0
                          ? "text-[#0d0c22]"
                          : "text-[#0d0c22]"
                      }`}
                    >
                      {matchedAreas.length > 0
                        ? `Eligible: ${matchedAreas
                            .map((m) => m.locality_name)
                            .join(", ")}`
                        : "PIN code not yet active in Kanpur launch coverage."}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <FieldLabel htmlFor="addr-l1">
                  House / Flat No., Street &amp; Locality *
                </FieldLabel>
                <Input
                  id="addr-l1"
                  required
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="e.g., 113/45 Swaroop Nagar"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <FieldLabel htmlFor="addr-l2">Area / Sector (optional)</FieldLabel>
                  <Input
                    id="addr-l2"
                    value={line2}
                    onChange={(e) => setLine2(e.target.value)}
                  />
                </div>
                <div>
                  <FieldLabel htmlFor="addr-lm">Landmark (optional)</FieldLabel>
                  <Input
                    id="addr-lm"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                  />
                </div>
              </div>

              <Button type="submit" variant="primary" disabled={saving}>
                {saving ? "Saving Address..." : "Save Address"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {addresses.map((addr) => (
          <Card key={addr.id}>
            <CardContent className="p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#0d0c22] font-semibold">
                <MapPin className="h-4 w-4" />
                <span>{addr.label}</span>
              </div>
              <p className="text-sm text-[#0d0c22]">{addr.address_line_1}</p>
              {addr.address_line_2 && (
                <p className="text-xs text-[#524b63]">{addr.address_line_2}</p>
              )}
              {addr.landmark && (
                <p className="text-xs text-[#6e6d7a]">
                  Landmark: {addr.landmark}
                </p>
              )}
              <p className="text-xs font-medium text-[#524b63] tabular-nums">
                {addr.city}, {addr.state} — {addr.pin_code}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

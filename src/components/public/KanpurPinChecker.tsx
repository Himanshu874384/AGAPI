"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, MapPin, Search } from "lucide-react";
import { KANPUR_INITIAL_AREAS } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { isValidIndianPinCode } from "@/lib/utils";
import type { ServiceAreaSeed } from "@/types/domain";

export function KanpurPinChecker({
  areas = KANPUR_INITIAL_AREAS,
}: {
  areas?: ServiceAreaSeed[];
}) {
  const [pin, setPin] = useState("");
  const [checkedPin, setCheckedPin] = useState<string | null>(null);

  const matchedAreas = checkedPin
    ? areas.filter(
        (area) => area.pinCode === checkedPin && area.isActive
      )
    : [];

  const isInvalidFormat =
    checkedPin !== null && !isValidIndianPinCode(checkedPin);

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    setCheckedPin(pin.trim());
  }

  return (
    <div className="rounded-[16px] border border-[#e7e7e9] bg-[#ffffff] p-6 sm:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.5px] text-[#3a3546]">
            <MapPin className="h-3.5 w-3.5 text-[#ea4c89]" />
            <span>Kanpur Launch Coverage</span>
          </div>
          <h3 className="text-[20px] sm:text-[24px] font-bold text-[#0d0c22]">
            Check service availability in your parent&apos;s PIN code
          </h3>
          <p className="text-[14px] text-[#524b63]">
            Serving Kanpur localities including 208001 Civil Lines, 208002
            Swaroop Nagar, 208017 Kalyanpur, and 208011 Kidwai Nagar.
          </p>
        </div>

        <form
          onSubmit={handleCheck}
          className="flex h-[56px] w-full max-w-md items-center rounded-full bg-[#f3f3f6] pl-5 pr-2"
        >
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="Enter 6-digit Kanpur PIN (e.g. 208002)"
            aria-label="Enter 6-digit Kanpur PIN code"
            className="w-full bg-transparent text-[14px] text-[#060318] placeholder:text-[#6e6d7a] focus:outline-none tabular-nums"
          />
          <button
            type="submit"
            aria-label="Check PIN code"
            className="inline-flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-full bg-[#ea4c89] text-[#ffffff] hover:bg-[#d93d79] transition-colors cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </div>

      {checkedPin !== null && (
        <div className="mt-5 border-t border-[#e7e7e9] pt-4">
          {isInvalidFormat ? (
            <div className="flex items-center gap-2 text-[13px] font-medium text-[#0d0c22]">
              <AlertCircle className="h-4 w-4 text-[#ea4c89] shrink-0" />
              <span>Please enter a valid 6-digit Indian PIN code.</span>
            </div>
          ) : matchedAreas.length > 0 ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 text-[14px] text-[#0d0c22]">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-[#ea4c89] shrink-0" />
                <span>
                  Active Kanpur coverage in{" "}
                  <strong>
                    {matchedAreas.map((a) => a.localityName).join(", ")} (
                    {checkedPin})
                  </strong>
                  . Final assignment is confirmed by our team.
                </span>
              </div>
              <Button variant="primary" size="sm" asChild>
                <Link href="/book">Request Service</Link>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 text-[14px] text-[#524b63]">
                <AlertCircle className="h-4 w-4 mt-0.5 text-[#ea4c89] shrink-0" />
                <span>
                  PIN code <strong className="tabular-nums">{checkedPin}</strong>{" "}
                  is outside our current active Kanpur zones. Share your
                  parent&apos;s locality to request expansion.
                </span>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/contact">Request Coverage</Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

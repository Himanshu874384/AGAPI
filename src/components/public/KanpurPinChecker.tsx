"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, MapPin } from "lucide-react";
import { KANPUR_INITIAL_AREAS } from "@/config/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
    ? areas.filter((area) => area.pinCode === checkedPin && area.isActive)
    : [];

  const isInvalidFormat =
    checkedPin !== null && !isValidIndianPinCode(checkedPin);

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    setCheckedPin(pin.trim());
  }

  return (
    <div className="rounded-lg border border-[#DDD7CA] bg-[#FFFFFF] p-6 sm:p-8 agapi-card-shadow">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#7A6336]">
            <MapPin className="h-3.5 w-3.5" />
            <span>Kanpur Service Coverage</span>
          </div>
          <h3 className="font-heading text-[22px] font-semibold text-[#173D32]">
            Check availability in your parent&apos;s PIN code
          </h3>
          <p className="text-[14px] text-[#565E59]">
            Active across major Kanpur neighbourhoods including 208001 Civil
            Lines, 208002 Swaroop Nagar, 208017 Kalyanpur, and 208011 Kidwai
            Nagar.
          </p>
        </div>

        <form
          onSubmit={handleCheck}
          className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row"
        >
          <Input
            type="text"
            inputMode="numeric"
            maxLength={6}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="Enter 6-digit Kanpur PIN (e.g. 208002)"
            aria-label="Enter 6-digit Kanpur PIN code"
            className="tabular-nums"
          />
          <Button type="submit" variant="primary" size="lg" className="shrink-0">
            Check Availability
          </Button>
        </form>
      </div>

      {checkedPin !== null && (
        <div className="mt-5 border-t border-[#DDD7CA] pt-4">
          {isInvalidFormat ? (
            <div className="flex items-center gap-2 text-[14px] text-[#8B2E2A]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Please enter a valid 6-digit Indian PIN code.</span>
            </div>
          ) : matchedAreas.length > 0 ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 text-[14px] text-[#173D32]">
                <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
                <span>
                  AGAPI coordinates services in{" "}
                  <strong>
                    {matchedAreas.map((a) => a.localityName).join(", ")} (
                    {checkedPin})
                  </strong>
                  . Final slot assignment is confirmed by our Kanpur team.
                </span>
              </div>
              <Button variant="primary" size="sm" asChild>
                <Link href="/book">Request a Service</Link>
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-2.5 text-[14px] text-[#6E5629]">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <span>
                  PIN code <strong className="tabular-nums">{checkedPin}</strong>{" "}
                  is outside our current active Kanpur zones. Share your
                  parent&apos;s locality to request coverage.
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
